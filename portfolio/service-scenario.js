/* Original bilingual scenario, fictional examples. */
(function(root){const content={
  "en": {
    "title": "Handle a difficult customer request",
    "subtitle": "Workplace English · B1–B2",
    "intro": "A short branching scenario for service teams. Practise acknowledging a concern, asking a useful question and offering a realistic next step.",
    "objective": "By the end, you can respond to a dissatisfied customer using a calm, specific and actionable message.",
    "start": "Start scenario",
    "next": "Continue",
    "retry": "Try again",
    "finish": "See results",
    "answer": "Check response",
    "progress": "Decision",
    "score": "First-attempt score",
    "complete": "Scenario complete",
    "summary": "Acknowledge the concern. Clarify what is needed. Offer a specific next step without making promises you cannot keep.",
    "review": "Review your decisions",
    "reset": "Restart scenario",
    "language": "Language",
    "scenario": "Customer scenario",
    "choice": "Choose the best response.",
    "good": "Effective response",
    "bad": "Consider the impact",
    "reflection": "Transfer to work: use the same three steps when a customer raises a new concern.",
    "steps": [
      {
        "context": "A customer writes: “I have already contacted your team twice about this issue. Nobody has explained what is happening.”",
        "question": "How should you open your reply?",
        "options": [
          "We are very busy at the moment.",
          "I understand how frustrating it is to contact us twice without an explanation.",
          "You need to contact the right department."
        ],
        "correct": 1,
        "feedback": [
          "This focuses on your workload rather than the customer's concern.",
          "Acknowledging the customer's experience shows you have understood the problem without assigning blame.",
          "Redirecting the customer immediately may sound dismissive. Acknowledge the concern first."
        ]
      },
      {
        "context": "You know the issue exists, but you do not have enough information to identify the relevant request.",
        "question": "Which question helps you move the case forward?",
        "options": [
          "Why didn't you include the details before?",
          "Can you send everything again?",
          "Could you share your reference number so I can check the previous messages?"
        ],
        "correct": 2,
        "feedback": [
          "This may blame the customer and does not specify what you need.",
          "A broad request increases the customer's effort. Ask for the minimum useful detail.",
          "A precise, polite question explains what you need and why."
        ]
      },
      {
        "context": "You can review the records today, but the technical team has not confirmed when the issue will be resolved.",
        "question": "Which closing statement is both helpful and accurate?",
        "options": [
          "I'll check the previous messages and update you by the end of today, even if the issue is not resolved yet.",
          "I guarantee it will be fixed today.",
          "There is nothing else I can do."
        ],
        "correct": 0,
        "feedback": [
          "This makes a commitment you control: an update, rather than a guaranteed resolution.",
          "This promises an outcome that you cannot verify or control.",
          "This closes the conversation without offering a next step."
        ]
      }
    ]
  },
  "it": {
    "title": "Gestire una richiesta difficile di un cliente",
    "subtitle": "Inglese professionale · B1–B2",
    "intro": "Un breve scenario decisionale per i team di assistenza. Esercitati a riconoscere una difficoltà, chiedere un'informazione utile e proporre un passo successivo realistico.",
    "objective": "Al termine saprai rispondere a un cliente insoddisfatto con un messaggio calmo, preciso e orientato alla soluzione.",
    "start": "Inizia lo scenario",
    "next": "Continua",
    "retry": "Riprova",
    "finish": "Vedi i risultati",
    "answer": "Verifica la risposta",
    "progress": "Decisione",
    "score": "Punteggio al primo tentativo",
    "complete": "Scenario completato",
    "summary": "Riconosci la difficoltà. Chiarisci cosa serve. Proponi un passo concreto senza fare promesse che non puoi mantenere.",
    "review": "Rivedi le decisioni",
    "reset": "Ricomincia",
    "language": "Lingua",
    "scenario": "Situazione del cliente",
    "choice": "Scegli la risposta più efficace.",
    "good": "Risposta efficace",
    "bad": "Valuta l'effetto della risposta",
    "reflection": "Applicazione al lavoro: usa gli stessi tre passaggi quando un cliente segnala un nuovo problema.",
    "steps": [
      {
        "context": "Un cliente scrive: «Ho già contattato il vostro team due volte per questo problema. Nessuno mi ha spiegato cosa sta succedendo.»",
        "question": "Come iniziare la risposta?",
        "options": [
          "In questo momento siamo molto impegnati.",
          "Capisco quanto sia frustrante averci contattato due volte senza ricevere una spiegazione.",
          "Deve contattare il reparto competente."
        ],
        "correct": 1,
        "feedback": [
          "Questa risposta si concentra sul carico di lavoro, anziché sulla difficoltà del cliente.",
          "Riconoscere l'esperienza del cliente dimostra comprensione senza attribuire colpe.",
          "Reindirizzare subito il cliente può sembrare sbrigativo. Riconosci prima la difficoltà."
        ]
      },
      {
        "context": "Sai che il problema esiste, ma non hai informazioni sufficienti per individuare la richiesta pertinente.",
        "question": "Quale domanda aiuta a far avanzare la pratica?",
        "options": [
          "Perché non ha incluso prima i dettagli?",
          "Può inviare di nuovo tutto?",
          "Potrebbe indicarmi il numero di riferimento, così posso controllare i messaggi precedenti?"
        ],
        "correct": 2,
        "feedback": [
          "Questa domanda rischia di colpevolizzare il cliente e non specifica cosa serve.",
          "Una richiesta generica aumenta lo sforzo del cliente. Chiedi il minimo dettaglio utile.",
          "Una domanda precisa e cortese spiega quale dato serve e perché."
        ]
      },
      {
        "context": "Puoi controllare la documentazione oggi, ma il team tecnico non ha ancora confermato quando risolverà il problema.",
        "question": "Quale chiusura è utile e accurata?",
        "options": [
          "Controllerò i messaggi precedenti e le darò un aggiornamento entro oggi, anche se il problema non sarà ancora risolto.",
          "Le garantisco che sarà risolto oggi.",
          "Non posso fare altro."
        ],
        "correct": 0,
        "feedback": [
          "Ti impegni a un'azione che controlli: fornire un aggiornamento, non garantire la risoluzione.",
          "Prometti un risultato che non puoi verificare né controllare.",
          "Chiudi la conversazione senza offrire un passo successivo."
        ]
      }
    ]
  }
};
function initial(){return {index:0,attempts:[null,null,null],mastered:[false,false,false],selected:null};}
function choose(state,choice){if(!Number.isInteger(choice)||choice<0||choice>2||state.index>=3||state.mastered[state.index])return state;const i=state.index;const correct=choice===content.en.steps[i].correct;return {...state,selected:choice,attempts:state.attempts.map((v,k)=>k===i&&v===null?correct:v),mastered:state.mastered.map((v,k)=>k===i?correct:v)};}
function advance(state){return state.index<3&&state.mastered[state.index]?{...state,index:state.index+1,selected:null}:state;}
function score(state){return state.attempts.filter(v=>v===true).length;}
const api={content,initial,choose,advance,score};if(typeof module==='object'&&module.exports)module.exports=api;else root.ServiceScenario=api;})(typeof globalThis!=='undefined'?globalThis:this);