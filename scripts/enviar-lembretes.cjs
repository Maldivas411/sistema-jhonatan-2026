const {
    initializeApp,
    cert
} = require("firebase-admin/app");

const {
    getFirestore,
    FieldValue
} = require("firebase-admin/firestore");

const {
    getMessaging
} = require("firebase-admin/messaging");

const credencialTexto =
    process.env.FIREBASE_SERVICE_ACCOUNT;

if (!credencialTexto) {
    throw new Error(
        "O segredo FIREBASE_SERVICE_ACCOUNT não foi configurado."
    );
}

const credencial = JSON.parse(
    credencialTexto
);

initializeApp({
    credential: cert(credencial)
});

const bancoDeDados = getFirestore();
const mensagens = getMessaging();

const ENDERECO_SISTEMA =
    "https://maldivas411.github.io/sistema-jhonatan-2026/";

async function buscarAparelhos() {
    const resultado = await bancoDeDados
        .collection("tokensNotificacao")
        .get();

    return resultado.docs
        .map((documento) => ({
            referencia: documento.ref,
            token: documento.data().token
        }))
        .filter((item) => Boolean(item.token));
}

function compromissoDeveSerAvisado(
    compromisso,
    agora
) {
    if (compromisso.status === "Concluído") {
        return false;
    }

    if (compromisso.lembreteEnviado === true) {
        return false;
    }

    if (!compromisso.lembreteEm) {
        return false;
    }

    const horarioLembrete = new Date(
        compromisso.lembreteEm
    );

    if (
        Number.isNaN(
            horarioLembrete.getTime()
        )
    ) {
        return false;
    }

    const horarioCompromisso = new Date(
        compromisso.compromissoEm ||
        `${compromisso.data}T${compromisso.hora}:00`
    );

    if (
        Number.isNaN(
            horarioCompromisso.getTime()
        )
    ) {
        return false;
    }

    const limiteFinal = new Date(
        horarioCompromisso.getTime() +
        60 * 60 * 1000
    );

    return (
        agora >= horarioLembrete &&
        agora <= limiteFinal
    );
}

function mensagemDoCompromisso(
    compromisso
) {
    const titulo =
        `📅 ${
            compromisso.titulo ||
            "Compromisso"
        }`;

    const dataFormatada =
        compromisso.data
            ? compromisso.data
                .split("-")
                .reverse()
                .join("/")
            : "";

    const mensagem =
        `${dataFormatada} às ${
            compromisso.hora || ""
        }` +
        (
            compromisso.descricao
                ? ` — ${compromisso.descricao}`
                : ""
        );

    return {
        titulo,
        mensagem
    };
}

async function enviarLembrete(
    documento,
    aparelhos
) {
    const compromisso = documento.data();

    const conteudo =
        mensagemDoCompromisso(
            compromisso
        );

    const tokens = aparelhos.map(
        (aparelho) => aparelho.token
    );

    const resposta =
        await mensagens.sendEachForMulticast({
            tokens,

            data: {
                titulo: conteudo.titulo,
                mensagem: conteudo.mensagem,
                compromissoId: documento.id
            },

            webpush: {
                headers: {
                    Urgency: "high"
                },

                fcmOptions: {
                    link: ENDERECO_SISTEMA
                }
            }
        });

    const exclusoes = [];

    resposta.responses.forEach(
        (resultado, indice) => {
            if (resultado.success) {
                return;
            }

            const codigo =
                resultado.error?.code || "";

            if (
                codigo ===
                    "messaging/registration-token-not-registered" ||
                codigo ===
                    "messaging/invalid-registration-token"
            ) {
                exclusoes.push(
                    aparelhos[indice]
                        .referencia
                        .delete()
                );
            }
        }
    );

    await Promise.all(exclusoes);

    if (resposta.successCount > 0) {
        await documento.ref.update({
            lembreteEnviado: true,

            lembreteEnviadoEm:
                FieldValue.serverTimestamp()
        });
    }

    console.log(
        `Compromisso ${documento.id}: ` +
        `${resposta.successCount} enviado(s), ` +
        `${resposta.failureCount} falha(s).`
    );
}

async function executar() {
    const agora = new Date();

    console.log(
        `Verificação iniciada em ${
            agora.toISOString()
        }`
    );

    const aparelhos =
        await buscarAparelhos();

    if (aparelhos.length === 0) {
        console.log(
            "Nenhum aparelho registrado."
        );

        return;
    }

    const resultadoAgenda =
        await bancoDeDados
            .collection("agenda")
            .get();

    const compromissosPendentes =
        resultadoAgenda.docs.filter(
            (documento) =>
                compromissoDeveSerAvisado(
                    documento.data(),
                    agora
                )
        );

    console.log(
        `${compromissosPendentes.length} ` +
        "lembrete(s) pendente(s)."
    );

    for (
        const documento
        of compromissosPendentes
    ) {
        await enviarLembrete(
            documento,
            aparelhos
        );
    }
}

executar()
    .then(() => {
        console.log(
            "Verificação concluída."
        );
    })
    .catch((erro) => {
        console.error(
            "Erro ao enviar lembretes:",
            erro
        );

        process.exitCode = 1;
    });
