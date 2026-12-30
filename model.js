/* MACHINE. — domain model, independent of the UI */
(function(root){
'use strict';
const E={
 legpress:{name:'Beinpresse',group:'Oberschenkel · Gesäß',sets:2,min:10,max:12,rest:120,unit:'reps',step:5,cues:['Füße etwa schulterbreit; Rücken am Polster halten.','Knie in Richtung der Zehen bewegen; nicht durchdrücken.','Nur so tief, wie die Hüfte stabil am Polster bleibt.'],alt:['legcurl','glute']},
 chest:{name:'Brustpresse',group:'Brust · Trizeps · vordere Schulter',sets:2,min:10,max:12,rest:120,unit:'reps',step:2.5,cues:['Sitz so einstellen, dass die Griffe etwa auf Brusthöhe liegen.','Schultern entspannt halten, kontrolliert drücken und zurückführen.','Bei Schulterschmerzen abbrechen; Gerät vom Studio zeigen lassen.'],alt:['chest']},
 lat:{name:'Latzug zur Brust',group:'Rücken · Bizeps',sets:2,min:10,max:12,rest:120,unit:'reps',step:2.5,cues:['Oberschenkelpolster einstellen; Griff schmerzfrei wählen.','Griff zur oberen Brust ziehen; Ellbogen nach unten führen.','Oberkörper ruhig halten; niemals hinter den Kopf ziehen.'],alt:['row']},
 legcurl:{name:'Beinbeuger',group:'Hintere Oberschenkel',sets:2,min:10,max:15,rest:90,unit:'reps',step:2.5,cues:['Drehachse am Knie ausrichten und Polster einstellen.','Knie kontrolliert beugen; Hüfte am Sitz halten.','Langsam zurückführen.'],alt:['glute']},
 lateral:{name:'Seitheben',group:'Seitliche Schulter',sets:2,min:12,max:15,rest:90,unit:'reps',step:1,cues:['Sehr leicht beginnen; Ellbogen leicht gebeugt.','Arme seitlich bis zum schmerzfreien Bewegungsbereich heben.','Nicht mit Schwung oder hochgezogenen Schultern arbeiten.'],alt:[]},
 curl:{name:'Bizepscurls',group:'Bizeps',sets:2,min:10,max:15,rest:90,unit:'reps',step:1,cues:['Oberarme nah am Körper lassen.','Unterarme kontrolliert anheben und absenken.','Gewicht je Kurzhantel eintragen.'],alt:['hammer']},
 tricepsRope:{name:'Trizepsdrücken (Seil)',group:'Trizeps',sets:2,min:10,max:15,rest:90,unit:'reps',step:2.5,cues:['Oberarme nah am Oberkörper; Ellbogen ruhig halten.','Seil nach unten drücken; kontrolliert zurück.','Keine ruckartigen Bewegungen.'],alt:['tricepsBar']},
 deadbug:{name:'Dead Bug',group:'Rumpf',sets:2,min:8,max:12,rest:60,unit:'side',step:0,cues:['Rückenlage, Arme nach oben, Knie gebeugt.','Gegengleichen Arm und Bein nur so weit strecken, wie der Rücken stabil bleibt.','Ruhig atmen; Wiederholungen je Seite erfassen.'],alt:['plank']},
 row:{name:'Rudern am Kabelzug',group:'Rücken · hintere Schulter · Bizeps',sets:2,min:10,max:12,rest:120,unit:'reps',step:2.5,cues:['Aufrecht sitzen, Wirbelsäule neutral halten.','Griff Richtung Bauch ziehen; Ellbogen nach hinten führen.','Kontrolliert zurück, ohne mit dem Oberkörper zu schwingen.'],alt:['lat']},
 hip:{name:'Hip Thrust (Maschine)',group:'Gesäß · Hüftstreckung',sets:2,min:10,max:12,rest:120,unit:'reps',step:2.5,cues:['Polster und Fußposition vom Studio zeigen lassen.','Hüfte kontrolliert strecken; Rippen und Becken stabil halten.','Nicht ins Hohlkreuz überstrecken.'],alt:['glute']},
 hammer:{name:'Hammercurls',group:'Bizeps · Ober-/Unterarm',sets:2,min:10,max:15,rest:90,unit:'reps',step:1,cues:['Handflächen zeigen zueinander, Handgelenke neutral.','Oberarme ruhig halten, Hanteln kontrolliert heben.','Gewicht je Kurzhantel eintragen.'],alt:['curl']},
 tricepsBar:{name:'Trizepsdrücken (Stange)',group:'Trizeps',sets:2,min:10,max:15,rest:90,unit:'reps',step:2.5,cues:['Oberarme nah am Körper halten.','Stange kontrolliert nach unten drücken.','Ellbogen bleiben ruhig; kein Schwung.'],alt:['tricepsRope']},
 plank:{name:'Unterarmstütz',group:'Rumpf',sets:2,min:20,max:30,rest:60,unit:'sec',step:0,cues:['Ellbogen unter den Schultern; Körper möglichst in einer Linie.','Bauch anspannen, ruhig weiteratmen.','Bei Formverlust oder Schulterschmerz beenden.'],alt:['deadbug']},
 glute:{name:'Glute Bridge',group:'Gesäß · Hüftstreckung',sets:2,min:10,max:15,rest:90,unit:'sidefree',step:0,cues:['Rückenlage, Füße aufstellen.','Hüfte kontrolliert anheben; Rücken nicht überstrecken.','Oben kurz halten, langsam absenken.'],alt:['hip']}
};
// Only equivalent alternatives are offered in the UI; do not silently replace muscle groups.
E.legpress.alt=[]; E.legcurl.alt=[]; E.chest.alt=[];
const P={A:['legpress','chest','lat','legcurl','lateral','curl','tricepsRope','deadbug'],B:['legpress','row','chest','legcurl','hip','hammer','tricepsBar','plank']};
const RATINGS={easy:'Zu leicht',good:'Genau richtig',hard:'Sehr anstrengend',heavy:'Zu schwer / Technik',pain:'Schmerzen'};
const ID=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const clone=x=>JSON.parse(JSON.stringify(x));
const num=x=>typeof x==='number'&&Number.isFinite(x)?x:null;
const localDate=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function dateOf(s){return localDate(new Date(s));}
function blank(){return {version:1,profile:{name:'',weeklyGoal:3,sound:false,increments:{},setTargets:{},mode:'guided'},workouts:[],measurements:[],checkins:[],active:null};}
function hydrate(d){if(!d||d.version!==1||!Array.isArray(d.workouts)||!Array.isArray(d.measurements)||!Array.isArray(d.checkins))throw Error('Ungültiger Datenstand.');let b=blank();return {...b,...d,profile:{...b.profile,...d.profile,increments:d.profile?.increments||{},setTargets:d.profile?.setTargets||{}}};}
function works(s){return s&&s.done&&s.type==='work'&&num(s.reps)!==null&&s.reps>0;}
function latestEntry(state,id){for(const w of [...state.workouts].reverse()){const e=w.entries.find(x=>x.exercise===id&&(x.rating==='pain'||(!x.skipped&&x.sets.some(works))));if(e)return {entry:e,workout:w};}return null;}
function recommendation(state,id){const ex=E[id], prev=latestEntry(state,id);if(!prev)return {kind:'new',value:null,reason:'Startgewicht im Studio ermitteln; mit leichter Belastung beginnen.'};
 const sets=prev.entry.sets.filter(works);const weighted=ex.unit==='reps';let last=weighted?sets.map(s=>num(s.weight)).filter(v=>v!==null):[];let value=last.length?last[last.length-1]:null;
 const allSame=last.length===sets.length&&last.every(x=>x===last[0]);const target=prev.entry.targetSets||ex.sets;const planned=state.profile.setTargets[id]||ex.sets;let full=sets.length>=target&&sets.every(s=>s.reps>=ex.max);const rating=prev.entry.rating;
 if(rating==='pain')return {kind:'pain',value:null,reason:'Zuletzt Schmerzen gemeldet. Vor erneuter Belastung Ursache klären.'};
 if(rating==='heavy')return {kind:'reduce',value,reason:'Zuletzt Technikprobleme. Gewicht reduzieren oder Übung prüfen.'};
 if(!weighted)return {kind:full&&['good','easy'].includes(rating)?'duration':'keep',value:null,reason:full&&['good','easy'].includes(rating)?'Ziel sauber erreicht. Dauer/Wiederholungen erst nach Bedarf steigern.':'Zeit bzw. Wiederholungen kontrolliert im Zielbereich halten.'};
 if(full&&allSame&&value!==null&&['good','easy'].includes(rating)&&planned<=target){let step=Number(state.profile.increments[id]??ex.step);if(step>0)return {kind:'increase',value:Math.round((value+step)*100)/100,previous:value,reason:'Ziel in allen Arbeitssätzen mit Kraftreserve erreicht.'};}
 return {kind:'keep',value,reason:planned>target?'Satzzahl steigt – Gewicht zunächst beibehalten.':'Gewicht beibehalten; saubere Ausführung hat Vorrang.'};
}
function nextPlan(state){const last=state.workouts.filter(w=>w.plan==='A'||w.plan==='B').at(-1);return last?.plan==='A'?'B':'A';}
function newSet(weight=null,type='work'){return {id:ID(),type,weight,reps:null,done:false};}
function makeEntry(state,id){let p=latestEntry(state,id), ex=E[id], target=state.profile.setTargets[id]||ex.sets;const sets=p?.entry.sets.filter(works)||[];let rec=recommendation(state,id);let w=rec.kind==='pain'?null:rec.kind==='reduce'?null:rec.kind==='increase'?rec.previous:rec.value;return {id:ID(),exercise:id,targetSets:target,sets:Array.from({length:target},(_,i)=>newSet(rec.kind==='pain'||rec.kind==='reduce'?null:(num(sets[i]?.weight)??w))),rating:null,note:'',skipped:false};}
function start(state,plan,now=Date.now()){if(state.active)throw Error('Es läuft bereits ein Training.');if(!P[plan])throw Error('Ungültiger Plan.');state.active={id:ID(),plan,startedAt:now,entries:P[plan].map(id=>makeEntry(state,id)),selected:0,restEnd:0,restEntry:null,pausedAt:null,pausedMs:0,steps:'',note:''};return state.active;}
function duration(w,now=Date.now()){let end=w.endedAt??w.pausedAt??now;return Math.max(0,Math.floor((end-w.startedAt-(w.pausedMs||0))/1000));}
function complete(state,now=Date.now()){const a=state.active;if(!a)throw Error('Kein Training aktiv.');if(!a.entries.some(e=>e.sets.some(works)))throw Error('Erfasse mindestens einen vollständigen Arbeitssatz.');if(state.workouts.some(w=>w.id===a.id)){state.active=null;return;}
 if(a.pausedAt){a.pausedMs+=(now-a.pausedAt);a.pausedAt=null;}
 const w={...clone(a),endedAt:now,date:dateOf(now),durationSec:duration(a,now)};delete w.restEnd;delete w.restEntry;delete w.pausedAt;state.workouts.push(w);state.active=null;return w;}
function weekStart(d=new Date()){let x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return localDate(x);}
function weekCount(state,when=new Date()){let start=weekStart(when),end=new Date(when);end.setDate(end.getDate()+7-((end.getDay()+6)%7));let till=localDate(end);return state.workouts.filter(x=>x.date>=start&&x.date<till).length;}
function points(state,id){return state.workouts.flatMap(w=>{let e=w.entries.find(e=>e.exercise===id&&!e.skipped);if(!e)return [];let valid=e.sets.filter(works);let v=valid.map(s=>E[id].unit==='reps'?num(s.weight):num(s.reps)).filter(x=>x!==null);return v.length?[{date:w.date,value:Math.max(...v),reps:Math.max(...valid.map(s=>s.reps))}]:[]});}
function achievements(state){let n=state.workouts.length, arm=state.workouts.filter(w=>w.entries.some(e=>['curl','hammer','tricepsRope','tricepsBar'].includes(e.exercise)&&!e.skipped&&e.sets.some(works))).length;let weeks=new Set(state.workouts.map(w=>weekStart(new Date(w.date+'T12:00:00'))));let best=Object.keys(E).some(id=>{let p=points(state,id);return p.some((q,i)=>i>0&&q.value>Math.max(...p.slice(0,i).map(a=>a.value)));});return [ ['flag','First Rep','Erstes Training',n>=1],['dumbbell','Getting Started','5 Trainings',n>=5],['shield','Built Different','10 Trainings',n>=10],['calendar-check','Consistency','4 aktive Wochen',weeks.size>=4],['trending-up','Personal Best','Neue Bestleistung',best],['trophy','Half Century','50 Trainings',n>=50],['biceps-flexed','Arm Day Approved','25 Einheiten mit Armtraining',arm>=25],['crown','Centurion','100 Trainings',n>=100] ];}
const M={E,P,RATINGS,ID,clone,num,localDate,blank,hydrate,works,latestEntry,recommendation,nextPlan,newSet,makeEntry,start,duration,complete,weekStart,weekCount,points,achievements};
if(typeof module!=='undefined')module.exports=M;else root.MACHINE=M;
})(globalThis);
