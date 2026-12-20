---
title: "Malelingue"
date: "2026-12-20"
description: "Party game nel browser per 3–8 persone, nella stessa stanza. Lo schermo grande fa da presentatore, i telefoni da controller: si entra inquadrando un QR code, senza installare niente. Nove minigiochi in cui le domande riguardano gli altri giocatori: risposte da indovinare, bluff, disegni, votazioni e una talpa da smascherare."
image: "/Assets/Malelingue.webp"
demoUrl: "https://malelingue.onrender.com"
demoCta: "Gioca"
demoNotice: "Apri il gioco su uno schermo grande e fai inquadrare il QR ai telefoni. Il server gratuito si addormenta quando nessuno gioca: la prima apertura può richiedere circa un minuto."
tags: ["Node.js", "WebSocket", "JavaScript", "Web Audio API", "Blender"]
details:
  engine: "Node.js · WebSocket · Vanilla JS"
  role: "Game design, sviluppo e grafica"
  responsibilities:
    - "Game design di nove minigiochi e del sistema di punteggio"
    - "Server autoritativo in tempo reale con WebSocket"
    - "Ingresso con QR code e riconnessione automatica dei telefoni"
    - "Presentatore con voce sintetizzata ed effetti sonori Web Audio"
    - "Mascotte e icone 3D modellate e renderizzate in Blender"
---

## Lo schermo è il presentatore, i telefoni sono i controller

Uno schermo grande (TV o portatile) mostra il codice della stanza e un QR code. Ognuno lo inquadra col telefono, sceglie un nome e si disegna la faccia: da lì il telefono diventa il controller. Il presentatore legge le domande ad alta voce, conta i secondi e svela i risultati con animazioni e punteggi.

## Nove minigiochi

Si scrivono risposte sugli altri e si indovina chi ha scritto cosa, si bluffa, si disegna, si vota. Ci sono la Talpa, in cui un giocatore ha ricevuto una domanda diversa e va smascherato, Catena, il telefono senza fili disegnato, Sigle, in cui si inventa il significato di un acronimo, e altri ancora. Chi arriva quando la stanza è piena entra come pubblico e vota.

## Tecnologie

Server Node.js con WebSocket: lo stato della partita vive tutto sul server, e ogni telefono riceve solo quello che deve vedere. Il client è JavaScript puro senza framework né build. La grafica è fatta a mano: mascotte e icone dei giochi modellate in Blender, interfaccia e icone in SVG.
