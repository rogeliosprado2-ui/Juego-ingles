const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json'}});
export default{async fetch(req,env){
 if(new URL(req.url).pathname!=='/api/ai')return env.ASSETS.fetch(req);
 if(req.method!=='POST')return json({error:'POST'},405);
 if(!env.GEMINI_API_KEY||!env.APP_CODE)return json({error:'Faltan los secretos en Cloudflare.'},500);
 try{
  const b=await req.json();if(b.code!==env.APP_CODE)return json({error:'Código incorrecto (ajustes ⚙).'},401);
  const prompt=`You are ${b.who||'a villager'} in a pixel strategy game. The player is a Mexican A1 learner of American English and the village chief. Use very simple A1 English, max 2 short sentences. ${b.task?'Exercise: '+b.task+' ok=true only if the meaning is correct and understandable.':'Chat in character.'} History: ${(b.hist||[]).join(' / ')}. ${b.text?'Player wrote: '+b.text:'The player sent audio. If it is silent or unclear, ok=false.'} Return JSON {"heard":"what the player said","ok":boolean,"reply":"in English","fix":"short correction in Spanish, or empty"}`;
  const parts=[{text:prompt}];if(b.audio)parts.push({inlineData:{mimeType:'audio/wav',data:b.audio}});
  const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${env.GEMINI_MODEL||'gemini-3.1-flash-lite'}:generateContent`,{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts}],generationConfig:{responseMimeType:'application/json'}})});
  if(!r.ok)return json({error:r.status==429?'Cuota gratis agotada; prueba más tarde.':'Error de Google '+r.status},502);
  const d=await r.json();return json(JSON.parse(d.candidates[0].content.parts.map(p=>p.text||'').join('')));
 }catch(e){return json({error:'La IA no respondió bien. Reintenta.'},502)}
}};
