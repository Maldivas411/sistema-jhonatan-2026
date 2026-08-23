import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    doc,
    setDoc,
    deleteDoc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";

import {
    getMessaging,
    getToken
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-messaging.js";

const firebaseConfig = {
    apiKey: "AIzaSyCOfb1imPNZyclsv4BQx6Nrl31PY4ALaYI",
    authDomain: "sistema-jhonatan-2026.firebaseapp.com",
    projectId: "sistema-jhonatan-2026",
    storageBucket: "sistema-jhonatan-2026.firebasestorage.app",
    messagingSenderId: "173429499943",
    appId: "1:173429499943:web:de646a2f574a145e590602"
};

const aplicativoFirebase = initializeApp(firebaseConfig);
const autenticacao = getAuth(aplicativoFirebase);
const bancoDeDados = getFirestore(aplicativoFirebase);
const mensagensFirebase = getMessaging(aplicativoFirebase);
const provedorGoogle = new GoogleAuthProvider();

const emailAutorizado = "engenharia2015.2020@gmail.com";

async function entrarComGoogle() {
    try {
        const resultado = await signInWithPopup(
            autenticacao,
            provedorGoogle
        );

        const email = resultado.user.email?.toLowerCase();

        if (email !== emailAutorizado) {
            await signOut(autenticacao);
            alert("Esta conta Google não está autorizada.");
        }
    } catch (erro) {
        console.error("Erro no login:", erro);
        alert("Não foi possível entrar com o Google.");
    }
}

function criarPainelFirebase() {
    const painel = document.createElement("div");
    painel.id = "painelFirebase";

    painel.style.cssText = `
        position: fixed;
        top: 12px;
        right: 16px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: calc(100vw - 32px);
        padding: 10px 14px;
        background: #ffffff;
        border: 1px solid #d7dce5;
        border-radius: 12px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
        font-family: Arial, sans-serif;
        font-size: 13px;
    `;

    painel.innerHTML = `
        <span id="statusFirebase">Firebase desconectado</span>

        <button id="botaoFirebase" type="button">
            Entrar com Google
        </button>
    `;

    document.body.appendChild(painel);

    const botao = document.getElementById("botaoFirebase");

    botao.style.cssText = `
        padding: 8px 12px;
        border: none;
        border-radius: 8px;
        background: #101827;
        color: #ffffff;
        font-weight: bold;
        cursor: pointer;
    `;
}

criarPainelFirebase();

onAuthStateChanged(autenticacao, (usuario) => {
    const status = document.getElementById("statusFirebase");
    const botao = document.getElementById("botaoFirebase");

    if (
        usuario &&
        usuario.email?.toLowerCase() === emailAutorizado
    ) {
        status.textContent = `Conectado: ${usuario.email}`;
        botao.textContent = "Sair";

        botao.onclick = async () => {
            await signOut(autenticacao);
        };
    } else {
        status.textContent = "Firebase desconectado";
        botao.textContent = "Entrar com Google";
        botao.onclick = entrarComGoogle;
    }
});

async function ativarNotificacoesAgenda() {
    try {
        const usuario = autenticacao.currentUser;

        if (!usuario) {
            alert(
                "Entre com o Google antes de ativar os alertas."
            );

            return null;
        }

        if (!("Notification" in window)) {
            alert(
                "Este aparelho não oferece suporte às notificações."
            );

            return null;
        }

        const permissao =
            await Notification.requestPermission();

        if (permissao !== "granted") {
            alert(
                "A permissão para notificações não foi concedida."
            );

            return null;
        }

        const registroServiceWorker =
            await navigator.serviceWorker.register(
                "./firebase-messaging-sw.js",
                {
                    scope: "./"
                }
            );

        await registroServiceWorker.update();

        const registroAtivo =
            await navigator.serviceWorker.ready;

        const token = await getToken(
            mensagensFirebase,
            {
                vapidKey:
                    "BMn8_Oel6QBIRuro5SJlGfr2lav52alpJBtpExoeVFgoRnj4Gmt7-HarvxOl9Zr61DxZpayWJNO16CfFZ9qPj0Y",

                serviceWorkerRegistration:
                    registroAtivo
            }
        );

        if (!token) {
            alert(
                "Não foi possível identificar este aparelho para os alertas."
            );

            return null;
        }

        let idDispositivo = localStorage.getItem(
            "sistemaJhonatanIdDispositivo"
        );

        if (!idDispositivo) {
            idDispositivo = crypto.randomUUID();

            localStorage.setItem(
                "sistemaJhonatanIdDispositivo",
                idDispositivo
            );
        }

        await setDoc(
            doc(
                bancoDeDados,
                "tokensNotificacao",
                `${usuario.uid}_${idDispositivo}`
            ),
            {
                token: token,
                uid: usuario.uid,
                email: usuario.email,
                aparelho: navigator.userAgent,
                atualizadoEm: new Date().toISOString()
            }
        );

        alert(
            "Alertas ativados com sucesso neste aparelho."
        );

        return token;
    } catch (erro) {
        console.error(
            "Erro ao ativar notificações:",
            erro
        );

        alert(
            "Não foi possível ativar os alertas neste aparelho."
        );

        return null;
    }
}

window.firebaseJhonatan = {
    autenticacao,
    bancoDeDados,
    mensagensFirebase,
    ativarNotificacoesAgenda,

    usuarioAtual() {
        return autenticacao.currentUser;
    },

    entrarComGoogle,

    sair() {
        return signOut(autenticacao);
    },

    salvarDocumento(
        nomeColecao,
        identificador,
        dados
    ) {
        return setDoc(
            doc(
                bancoDeDados,
                nomeColecao,
                String(identificador)
            ),
            dados
        );
    },

    excluirDocumento(
        nomeColecao,
        identificador
    ) {
        return deleteDoc(
            doc(
                bancoDeDados,
                nomeColecao,
                String(identificador)
            )
        );
    },

    observarColecao(
        nomeColecao,
        receberDados
    ) {
        return onSnapshot(
            collection(
                bancoDeDados,
                nomeColecao
            ),
            (resultado) => {
                const dados = resultado.docs.map(
                    (documento) => ({
                        ...documento.data(),
                        id: documento.id
                    })
                );

                receberDados(dados);
            }
        );
    }
};

let pararSincronizacaoProspeccoes = null;

onAuthStateChanged(autenticacao, (usuario) => {
    const email = usuario?.email?.toLowerCase();

    if (
        email === emailAutorizado &&
        !pararSincronizacaoProspeccoes
    ) {
        pararSincronizacaoProspeccoes = onSnapshot(
            collection(
                bancoDeDados,
                "prospeccoes"
            ),
            (resultado) => {
                const prospeccoes = resultado.docs.map(
                    (documento) => ({
                        ...documento.data(),
                        id: documento.id
                    })
                );

                window.dispatchEvent(
                    new CustomEvent(
                        "prospeccoesFirebaseAtualizadas",
                        {
                            detail: prospeccoes
                        }
                    )
                );
            },
            (erro) => {
                console.error(
                    "Erro ao receber prospecções do Firebase:",
                    erro
                );
            }
        );
    }

    if (
        email !== emailAutorizado &&
        pararSincronizacaoProspeccoes
    ) {
        pararSincronizacaoProspeccoes();
        pararSincronizacaoProspeccoes = null;
    }
});

let pararSincronizacaoAgenda = null;

onAuthStateChanged(autenticacao, (usuario) => {
    const email = usuario?.email?.toLowerCase();

    if (
        email === emailAutorizado &&
        !pararSincronizacaoAgenda
    ) {
        pararSincronizacaoAgenda = onSnapshot(
            collection(
                bancoDeDados,
                "agenda"
            ),
            (resultado) => {
                const compromissos = resultado.docs.map(
                    (documento) => ({
                        ...documento.data(),

                        id:
                            Number(documento.id) ||
                            documento.id
                    })
                );

                window.dispatchEvent(
                    new CustomEvent(
                        "agendaFirebaseAtualizada",
                        {
                            detail: compromissos
                        }
                    )
                );
            },
            (erro) => {
                console.error(
                    "Erro ao receber a agenda do Firebase:",
                    erro
                );
            }
        );
    }

    if (
        email !== emailAutorizado &&
        pararSincronizacaoAgenda
    ) {
        pararSincronizacaoAgenda();
        pararSincronizacaoAgenda = null;
    }
});