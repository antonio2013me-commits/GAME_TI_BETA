/* ================= AUDIO ENGINE ================= */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
let isMuted = false;

function toggleMute() {
    isMuted = !isMuted;
    const btn = document.getElementById('mute-btn');
    if(btn) btn.innerText = isMuted ? "🔇 SOM: OFF" : "🔊 SOM: ON";
    if (!isMuted && audioCtx.state === 'suspended') audioCtx.resume();
}

const SoundFX = {
    playTone: (freq, type, duration, vol=0.1) => {
        if(isMuted) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    },
    noise: (duration) => {
        if(isMuted) return;
        const bufferSize = audioCtx.sampleRate * duration;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;
        const gain = audioCtx.createGain();
        gain.gain.value = 0.05;
        noise.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start();
    },
    alarm: () => {
        if(isMuted) return;
        const t = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(800, t);
        osc.frequency.linearRampToValueAtTime(400, t+0.5);
        gain.gain.value = 0.1;
        osc.start(); osc.stop(t+0.5);
    },
    xpError: () => {
        if(isMuted) return;
        SoundFX.playTone(150, 'sawtooth', 0.4, 0.2);
        setTimeout(() => SoundFX.playTone(100, 'sawtooth', 0.4, 0.2), 100);
    },
    type: () => SoundFX.playTone(800, 'square', 0.03, 0.05),
    success: () => { SoundFX.playTone(600, 'sine', 0.1); setTimeout(() => SoundFX.playTone(1200, 'sine', 0.2), 100); }
};

/* ================= ESTADO DO JOGO ================= */
const logDiv = document.getElementById('game-log');
const inputField = document.getElementById('cmd-input');
const recInput = document.getElementById('rec-input');

let gameState = { 
    sanity: 100, 
    score: 0, 
    levelIdx: 0, 
    name: "", 
    yearBorn: 0,
    waitingForName: true, 
    waitingForYear: false, 
    currentMap: {}, 
    finished: false, 
    inRecovery: false, 
    godMode: false,
    activeLevels: [] 
};

// Recovery Mode Hardcore (5 comandos + CD-Key)
let recoveryState = { 
    commandsNeeded: 5, 
    completed: 0, 
    timer: 60, // Começa com 60s, ganha +10s por acerto
    interval: null, 
    currentCmd: "",
    isCdKeyPhase: false 
};

const recoveryCmdsBase = ["CHKDSK /F", "FIXBOOT", "FIXMBR", "FORMAT C:", "SFC /SCANNOW", "BOOTCFG", "IPCONFIG /FLUSH", "NETSH WINSOCK RESET"];

/* ================= UTILITÁRIOS ================= */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generateCDKey() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let keyParts = [];
    for(let i=0; i<5; i++) {
        let part = "";
        for(let j=0; j<5; j++) part += chars.charAt(Math.floor(Math.random() * chars.length));
        keyParts.push(part);
    }
    return keyParts.join("-");
}

function print(text, type = "normal") {
    const p = document.createElement('div');
    p.className = "line " + type;
    p.innerHTML = text;
    logDiv.appendChild(p);
    logDiv.scrollTop = logDiv.scrollHeight;
    if(type !== 'dim' && !isMuted) SoundFX.type();
}

/* ================= SISTEMA DE "ROAST" (PIADAS DE GERAÇÃO) ================= */
function getGenerationRoast(year) {
    if (year < 1960) return "DETECTADO: FÓSSIL VIVO. Cuidado para não enfartar com o mouse.";
    if (year < 1980) return "GERAÇÃO COBOL. Respeito. Você programava em cartão perfurado.";
    if (year <= 1995) return "STATUS: VETERANO DA DISCADA. Sua sanidade já foi testada pelo Kazaa.";
    if (year <= 2005) return "ALERTA: GERAÇÃO PENDRIVE. Sabe formatar, mas chora se o Wi-Fi cair.";
    if (year <= 2012) return "⚠️ CRÍTICO: GERAÇÃO NUTELLA DETECTADA. Acha que 'Salvar' é só um ícone 3D.";
    if (year > 2012) return "ERRO: IDADE INSUFICIENTE. Volte para o TikTok, este sistema requer cérebro.";
    
    return "ANO INVÁLIDO. VIAJANTE DO TEMPO?";
}

/* ================= SCORE E RANKING ================= */
function saveHighScore(name, title, score) {
    let scores = JSON.parse(localStorage.getItem('techSagaScores')) || [];
    const date = new Date().toLocaleDateString();
    scores.push({ name, title, score, date, mode: gameState.godMode ? 'GOD' : 'NORMAL' });
    scores.sort((a, b) => b.score - a.score);
    scores = scores.slice(-5); 
    localStorage.setItem('techSagaScores', JSON.stringify(scores));
}

function clearHighScores() {
    localStorage.removeItem('techSagaScores');
    print("<br>MEMÓRIA DE RANKING FORMATADA (SCORE RESETADO).", "alert");
    SoundFX.xpError();
}

function getHighScores() {
    const scores = JSON.parse(localStorage.getItem('techSagaScores')) || [];
    if(scores.length === 0) return "<br>NENHUM REGISTRO ENCONTRADO.";
    let html = "<br>🏆 HALL OF FAME 🏆<br>";
    scores.forEach((s, i) => {
        html += `<span class="dim">#${i+1}</span> <span class="gold">${s.score}pts</span> - ${s.name} <span class="dim">(${s.date})</span><br>`;
    });
    return html;
}

/* ================= EASTER EGG: STEVE JOBS ================= */
async function triggerSteveJobsPrank() {
    SoundFX.xpError();
    const bsod = document.getElementById('bsod-screen');
    
    bsod.style.display = 'flex';
    bsod.style.flexDirection = 'column';
    bsod.style.justifyContent = 'center';
    bsod.style.alignItems = 'center';
    bsod.style.background = "#000";
    bsod.style.color = "#fff";
    bsod.style.textAlign = 'center';

    const animStyle = `
    <style>
        @keyframes magicalPulse {
            0%, 100% { filter: drop-shadow(0 0 2px currentColor) brightness(1); transform: scale(1); }
            50% { filter: drop-shadow(0 0 15px currentColor) brightness(1.3); transform: scale(1.05); }
        }
    </style>
    `;

    const coloredApple = `
    <pre style="font-family: 'Courier New', monospace; font-weight: bold; line-height: 1.1em; animation: magicalPulse 3s ease-in-out infinite;">
<span style="color: #5EBD3E">          .:'    </span>
<span style="color: #5EBD3E">       __ :'__   </span>
<span style="color: #FFB900">    .'\`  \`-'  \`\`.</span>
<span style="color: #F78200">   :          :  </span>
<span style="color: #E23838">   :          :  </span>
<span style="color: #973999">    :        :   </span>
<span style="color: #009CDF">     \`.__.-.__.' </span>
    </pre>
    `;

    bsod.innerHTML = `
        ${animStyle}
        ${coloredApple}
        <br>
        <h2 style="color: #ccc; letter-spacing: 2px;">FATAL ERROR: 0xTURTLENECK</h2>
        <p style="font-size: 1.2em; color: #aaa;">"Think Different" Exception.</p>
        <br>
        <p style="font-size: 1.1em;">Acesso Negado: O operador não está vestindo uma gola rolê preta.</p>
        <p style="font-size: 0.9em; margin-top: 5px;">Adquira um iDongle ($999) e tente novamente.</p>
        <br>
        <p style="color: #666; font-size: 0.8em;" class="blink">Reiniciando para ambiente compatível...</p>
    `;
    
    gameState.finished = true;
    setTimeout(() => { location.reload(); }, 10000);
}

/* ================= GERADOR DE ROTA (5 Perguntas por Era) ================= */
function generateGameRoute() {
    gameState.activeLevels = [];
    const eras = Object.keys(gameDatabase);
    
    eras.forEach(eraKey => {
        const eraData = gameDatabase[eraKey];
        let scenarios = [...eraData.scenarios]; 
        shuffleArray(scenarios);
        const selectedScenarios = scenarios.slice(0, 5); 
        
        selectedScenarios.forEach(scen => {
            gameState.activeLevels.push({
                year: eraKey,
                system: eraData.system,
                text: scen.text,
                choices: scen.choices
            });
        });
    });
}

/* ================= RECOVERY MODE ================= */
function triggerRecoveryMode() {
    gameState.inRecovery = true;
    document.getElementById('terminal-content').style.display = 'none'; 
    document.getElementById('recovery-screen').style.display = 'flex';
    
    recoveryState.commandsNeeded = 5;
    recoveryState.completed = 0;
    recoveryState.timer = 60; 
    recoveryState.isCdKeyPhase = false;
    
    nextRecoveryCmd();
    
    if(recoveryState.interval) clearInterval(recoveryState.interval);
    recoveryState.interval = setInterval(() => {
        recoveryState.timer--;
        document.getElementById('timer-val').innerText = recoveryState.timer;
        if(recoveryState.timer <= 15) SoundFX.alarm();
        if (recoveryState.timer <= 0) failRecovery();
    }, 1000);
    
    recInput.value = "";
    recInput.focus();
}

function nextRecoveryCmd() {
    // Último comando = CD-KEY
    if (recoveryState.completed === 4) {
        recoveryState.isCdKeyPhase = true;
        const key = generateCDKey();
        recoveryState.currentCmd = key;
        document.getElementById('rec-target').innerHTML = `ATIVAÇÃO NECESSÁRIA:<br><span id="target-cmd" style="font-size: 1.5em; color: yellow;">${key}</span>`;
    } else {
        const cmd = recoveryCmdsBase[Math.floor(Math.random() * recoveryCmdsBase.length)];
        recoveryState.currentCmd = cmd;
        document.getElementById('rec-target').innerHTML = `COMANDO NECESSÁRIO: <span id="target-cmd">${cmd}</span>`;
    }
    recInput.value = "";
}

function checkRecoveryInput() {
    const typed = recInput.value.toUpperCase().trim();
    if (typed === recoveryState.currentCmd) {
        // ACERTOU
        recoveryState.completed++;
        recoveryState.timer += 10; // Bônus de tempo
        document.getElementById('timer-val').innerText = recoveryState.timer;
        
        SoundFX.success();
        
        const log = document.getElementById('rec-log');
        log.innerHTML += `<div style="color:#0f0">[OK] VALIDAÇÃO ${recoveryState.completed}/5 (+10s)</div>`;
        log.scrollTop = log.scrollHeight;
        
        if (recoveryState.completed >= recoveryState.commandsNeeded) {
            successRecovery();
        } else {
            nextRecoveryCmd();
        }
    } else {
        // ERROU
        SoundFX.xpError();
        recInput.style.border = "2px solid red";
        setTimeout(() => recInput.style.border = "none", 200);
    }
    recInput.value = "";
}

function successRecovery() {
    clearInterval(recoveryState.interval);
    gameState.sanity = 70; 
    gameState.inRecovery = false;
    document.getElementById('recovery-screen').style.display = 'none';
    document.getElementById('terminal-content').style.display = 'flex';
    
    print("---------------------------------------", "dim");
    print("SISTEMA ATIVADO COM SUCESSO.", "gold");
    print("SANIDADE RESTAURADA PARA 70%.", "gold");
    inputField.focus();
    
    setTimeout(startLevel, 1000); 
}

function failRecovery() {
    clearInterval(recoveryState.interval);
    gameState.inRecovery = false;
    gameState.finished = true;
    
    document.body.classList.add('total-failure');
    document.getElementById('monitor-case').classList.add('shake-hard');
    document.getElementById('recovery-screen').style.display = 'none';
    document.getElementById('terminal-content').style.display = 'flex';
    
    SoundFX.xpError();
    print("<br><br>FATAL ERROR: LICENÇA EXPIRADA.", "alert");
    print("O SISTEMA FOI BLOQUEADO PELA MICROSOFT.", "alert");
    print("---------------------------------------", "dim");
    print(`SCORE FINAL: ${gameState.score}`, "gold");
    print("DIGITE 'RESTART' PARA FORMATAR.", "gold");

    setTimeout(() => {
        inputField.value = "";
        inputField.focus();
        recInput.blur();
    }, 100);
}

/* ================= GAMEPLAY PRINCIPAL ================= */
async function startLevel() {
    if(gameState.finished) return;

    if (gameState.levelIdx >= gameState.activeLevels.length) { 
        endGame(); 
        return; 
    }

    const level = gameState.activeLevels[gameState.levelIdx];
    
    document.getElementById('hud-level').innerText = `OS: ${level.system}`;
    document.getElementById('hud-sanity').innerText = `SANIDADE: ${gameState.sanity}% | SCORE: ${gameState.score}`;

    const prevLevel = gameState.levelIdx > 0 ? gameState.activeLevels[gameState.levelIdx - 1] : null;
    if (!prevLevel || prevLevel.year !== level.year) {
        print("<br>========================================", "dim");
        print(`>> INICIANDO SEQUÊNCIA: ${level.year} (${level.system})`, "gold");
        print("========================================", "dim");
        await new Promise(r => setTimeout(r, 1000));
    }

    print(`<br>[${gameState.levelIdx + 1}] ${level.text}`);
    
    let currentOptions = JSON.parse(JSON.stringify(level.choices));
    shuffleArray(currentOptions);
    gameState.currentMap = {};
    const keys = ['A', 'B', 'C', 'D'];

    currentOptions.forEach((opt, index) => {
        if(keys[index]) {
            const key = keys[index];
            gameState.currentMap[key] = opt;
            print(`[${key}] ${opt.text}`);
        }
    });
}

function processInput(input) {
    const key = input.toUpperCase().trim();
    
    // 1. LOGIN (NOME)
    if(gameState.waitingForName) {
        if(key === "") return;
        if(key === "SCORE") { print(getHighScores()); return; }
        if(key === "RESET SCORE") { clearHighScores(); return; }

        if(key === "STEVE JOBS") { 
            triggerSteveJobsPrank(); 
            return; 
        }

        if(key === "BILL GATES") {
             gameState.godMode = true;
             print("MODO DEUS ATIVADO.", "alert");
        }

        gameState.name = key;
        gameState.waitingForName = false;
        gameState.waitingForYear = true;
        
        SoundFX.success();
        print(`USUÁRIO: ${gameState.name}`);
        setTimeout(() => print("ANO DE NASCIMENTO (AAAA):", "gold"), 500);
        return;
    }

    // 2. ANO DE NASCIMENTO (AGORA COM PIADA)
    if(gameState.waitingForYear) {
        const year = parseInt(key);
        if (isNaN(year) || key.length !== 4) {
            print("ANO INVÁLIDO.", "alert");
            return;
        }
        gameState.yearBorn = year;
        gameState.waitingForYear = false;
        
        // CÁLCULO DA ZOERA
        print("ANALISANDO PERFIL PSICOGRÁFICO...", "dim");
        SoundFX.noise(0.3); 

        setTimeout(() => {
            const roast = getGenerationRoast(year);
            const style = year > 2000 ? "alert" : "gold"; 
            print(`<br>> ${roast}`, style);
            
            // Penalidade pra Nutella
            if (year > 2012) {
                gameState.sanity = 80;
                print("PENALIDADE APLICADA: -20% SANIDADE POR INEXPERIÊNCIA.", "alert");
            }

            print("<br>GERANDO ROTA DE SISTEMAS...", "dim");
            generateGameRoute();
            setTimeout(startLevel, 2500); // Delay maior pra ler a piada
        }, 1000);
        return;
    }

    // 3. RESTART
    if(gameState.finished && key === "RESTART") { location.reload(); return; }
    if(gameState.finished) return;

    // 4. PROCESSAR RESPOSTAS
    if(!gameState.currentMap[key]) { SoundFX.xpError(); return; }

    const choice = gameState.currentMap[key];
    let [sanityChange, msg, action] = choice.result;

    if(gameState.godMode && sanityChange < 0) sanityChange *= 2; 

    if (action === "stay") {
        print(`<br>> ${msg}`, "alert");
        SoundFX.xpError();
        return;
    }

    // ATUALIZAÇÃO DE SANIDADE E SCORE
    gameState.sanity += sanityChange;
    gameState.sanity = Math.min(100, gameState.sanity);
    
    // ---- LÓGICA DE PONTUAÇÃO PUNITIVA ----
    if (sanityChange < 0) {
        // Se a resposta for errada/prejudicial, PERDE PONTOS
        // Multiplicador 5x para doer bastante
        gameState.score += (sanityChange * 5); 
        if (gameState.score < 0) gameState.score = 0; // Trava no zero para não ficar negativo
    } else if (sanityChange > 0) {
        // Se a resposta for certa, GANHA pontos
        gameState.score += (10 + sanityChange * 2);
    } else {
        // Se for neutra (0), ganha um pouquinho por sobreviver
        gameState.score += 10;
    }
    // -------------------------------------

    print(`<br>> ${msg}`, sanityChange < 0 ? "alert" : "gold");

    if(action === "death") {
        gameState.sanity = 0;
        triggerRecoveryMode();
        return;
    } 
    
    if (action.startsWith("penalty:")) {
        const pKey = action.split(":")[1];
        gameState.currentMap = { "A": globalPenalties[pKey].choices[0] };
        print(globalPenalties[pKey].text, "penalty-text");
        print("[A] " + globalPenalties[pKey].choices[0].text);
        return;
    }

    // VERIFICA MUDANÇA DE ERA
    const currentLevel = gameState.activeLevels[gameState.levelIdx];
    const nextIdx = gameState.levelIdx + 1;
    
    if (nextIdx < gameState.activeLevels.length) {
        const nextLevel = gameState.activeLevels[nextIdx];
        if (nextLevel.year !== currentLevel.year) {
            checkEraPass(nextIdx); 
        } else {
            gameState.levelIdx++;
            SoundFX.success();
            setTimeout(startLevel, 1500);
        }
    } else {
        checkEraPass(nextIdx); // Fim
    }
}

function checkEraPass(nextIdx) {
    print("<br>----------------------------------------", "dim");
    print("FIM DO CICLO OPERACIONAL.", "dim");
    print("VERIFICANDO INTEGRIDADE DO SISTEMA...", "dim");
    
    setTimeout(() => {
        if (gameState.sanity >= 70) {
            SoundFX.success();
            print(`STATUS: ESTÁVEL (${gameState.sanity}%). AVANÇANDO.`, "gold");
            gameState.score += 100;
            gameState.levelIdx = nextIdx;
            setTimeout(startLevel, 2000);
        } else {
            SoundFX.alarm();
            print(`STATUS: CRÍTICO (${gameState.sanity}%).`, "alert");
            print("NECESSÁRIA REATIVAÇÃO MANUAL DO KERNEL.", "alert");
            setTimeout(triggerRecoveryMode, 2000);
        }
    }, 1500);
}

function endGame() {
    gameState.finished = true;
    SoundFX.success();
    let title = gameState.score > 1000 ? "LENDA DA INFORMÁTICA" : "SOBREVIVENTE DA TI";
    if (gameState.yearBorn > 2000) title = "MILAGRE DA GERAÇÃO Z";

    saveHighScore(gameState.name, title, gameState.score);
    
    print(`<div class="certificate-box"><div class="cert-name">${gameState.name}</div><div class="gold">${title}</div><div>SCORE FINAL: ${gameState.score}</div></div>`);
    print("PARABÉNS! SISTEMA ESTABILIZADO.", "gold");
    print(getHighScores());
    print("<br>DIGITE 'RESTART' PARA JOGAR DE NOVO.", "gold");
}

/* ================= BOOT SEQUENCE ================= */
const bootTextDiv = document.getElementById('boot-content');
const bootOverlay = document.getElementById('boot-overlay');
const bootSequenceData = [
    { text: "Award Modular BIOS v4.51PG", delay: 100 },
    { text: "Memory Test: ", delay: 0, type: "memory" },
    { text: "Detecting Primary Master ... QUANTUM FIREBALL", delay: 500 },
    { text: "BOOT DISK FAILURE. LOADING BACKUP...", delay: 1000 },
    { text: "SYSTEM READY.", delay: 500 }
];

async function playBootSequence() {
    setTimeout(() => { if(!isMuted) SoundFX.playTone(1000, 'square', 0.1, 0.1); }, 500);
    for (let line of bootSequenceData) {
        await new Promise(r => setTimeout(r, line.delay));
        if (line.type === "memory") {
            const memLine = document.createElement('div');
            memLine.style.display = 'inline-block';
            bootTextDiv.appendChild(memLine);
            for (let i = 0; i <= 64000; i += 2048) {
                memLine.innerText = `Memory Test: ${i}K OK`;
                await new Promise(r => setTimeout(r, 5));
            }
            bootTextDiv.appendChild(document.createElement('br'));
        } else {
            bootTextDiv.innerHTML += line.text + "<br>";
        }
    }
    await new Promise(r => setTimeout(r, 800));
    bootOverlay.classList.add('fade-out');
    setTimeout(() => {
        bootOverlay.style.display = 'none';
        startGameInterface(); 
    }, 500);
}

function startGameInterface() {
    document.getElementById('bios-screen').style.display = 'none';
    document.getElementById('terminal-content').style.opacity = 1;
    print("SISTEMA OPERACIONAL CARREGADO.", "dim");
    print("DIGITE SEU NOME PARA LOGIN:", "gold");
    inputField.focus();
}

// Event Listeners
document.getElementById('mute-btn').addEventListener('click', toggleMute);

document.querySelectorAll('.retro-btn[data-key]').forEach(btn => {
    btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        inputField.value = key;
        processInput(key);
        inputField.value = "";
    });
});

inputField.addEventListener('keypress', e => { 
    if(e.key==='Enter') { processInput(e.target.value); e.target.value=""; } 
});
recInput.addEventListener('keypress', e => {
    if(e.key === 'Enter') checkRecoveryInput();
});
document.addEventListener('keydown', (e) => {
    if (gameState.finished && e.key === 'Enter' && inputField.value.toUpperCase().trim() === "RESTART") {
        location.reload();
    }
});
document.addEventListener('click', () => {
    if(gameState.inRecovery) recInput.focus();
    else if(!gameState.finished) inputField.focus();
});

// Inicia
playBootSequence();