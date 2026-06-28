const MEMBERS = ["Player 1", "Player 2", "Player 3", "Player 4"];
const COLORS = ["#e35d3f", "#e7b84b", "#668ab7", "#72a484"];
const RELEASE_VERSION = "1.1.1";
const STORAGE_KEY = "family-cup-2026-final";
const MEMBER_AVATARS = {
  "dadtips":"avatars/dadtips.webp",
  "mumps":"avatars/mumps.webp",
  "jay":"avatars/jay.webp",
  "mani":"avatars/mani.webp"
};
const STRIKERS = [
  {id:"mbappe", name:"Kylian Mbappé", team:"France", flag:"🇫🇷"},
  {id:"kane", name:"Harry Kane", team:"England", flag:"🏴"},
  {id:"haaland", name:"Erling Haaland", team:"Norway", flag:"🇳🇴"},
  {id:"vinicius", name:"Vinícius Júnior", team:"Brazil", flag:"🇧🇷"}
];
const GOLDEN_GOAL_CAP = 6;
const OUTRIGHT_ODDS = {
  "France":4.5,"Spain":6,"England":7,"Argentina":7,"Portugal":10,"Brazil":11,"Germany":13,
  "Netherlands":17,"Norway":29,"Morocco":29,"United States":29,"Japan":34,"Mexico":41,
  "Colombia":41,"Belgium":51,"Switzerland":67,"Canada":101,"Sweden":101,"Ivory Coast":101,
  "Croatia":101,"Australia":126,"Austria":126,"Senegal":126,"Paraguay":201,"Egypt":201,
  "Ecuador":251,"Ghana":301,"DR Congo":401,"Bosnia & Herzegovina":401,"Cape Verde":501,
  "Algeria":501,"South Africa":751
};
const KNOCKOUT_STAGES = [
  {id:"LAST_32",label:"Last 32",short:"R32",dates:"28 Jun–4 Jul",matches:16,next:"Last 16",bonus:4},
  {id:"LAST_16",label:"Last 16",short:"R16",dates:"4–7 Jul",matches:8,next:"Quarter-finals",bonus:5},
  {id:"QUARTER_FINALS",label:"Quarter-finals",short:"QF",dates:"9–12 Jul",matches:4,next:"Semi-finals",bonus:6},
  {id:"SEMI_FINALS",label:"Semi-finals",short:"SF",dates:"14–15 Jul",matches:2,next:"Final",bonus:8},
  {id:"FINAL",label:"Final",short:"F",dates:"19 Jul",matches:1,next:"World champion",bonus:10}
];

const TEAMS = [
  ["A","Mexico",1,"🇲🇽"],["A","South Africa",3,"🇿🇦"],["A","South Korea",2,"🇰🇷"],["A","Czechia",4,"🇨🇿"],
  ["B","Canada",1,"🇨🇦"],["B","Bosnia & Herzegovina",4,"🇧🇦"],["B","Qatar",3,"🇶🇦"],["B","Switzerland",2,"🇨🇭"],
  ["C","Brazil",1,"🇧🇷"],["C","Morocco",2,"🇲🇦"],["C","Haiti",4,"🇭🇹"],["C","Scotland",3,"🏴"],
  ["D","United States",1,"🇺🇸"],["D","Paraguay",3,"🇵🇾"],["D","Australia",2,"🇦🇺"],["D","Türkiye",4,"🇹🇷"],
  ["E","Germany",1,"🇩🇪"],["E","Curaçao",4,"🇨🇼"],["E","Ivory Coast",3,"🇨🇮"],["E","Ecuador",2,"🇪🇨"],
  ["F","Netherlands",1,"🇳🇱"],["F","Japan",2,"🇯🇵"],["F","Sweden",4,"🇸🇪"],["F","Tunisia",3,"🇹🇳"],
  ["G","Belgium",1,"🇧🇪"],["G","Egypt",3,"🇪🇬"],["G","Iran",2,"🇮🇷"],["G","New Zealand",4,"🇳🇿"],
  ["H","Spain",1,"🇪🇸"],["H","Cape Verde",4,"🇨🇻"],["H","Saudi Arabia",3,"🇸🇦"],["H","Uruguay",2,"🇺🇾"],
  ["I","France",1,"🇫🇷"],["I","Senegal",2,"🇸🇳"],["I","Iraq",4,"🇮🇶"],["I","Norway",3,"🇳🇴"],
  ["J","Argentina",1,"🇦🇷"],["J","Algeria",3,"🇩🇿"],["J","Austria",2,"🇦🇹"],["J","Jordan",4,"🇯🇴"],
  ["K","Portugal",1,"🇵🇹"],["K","DR Congo",4,"🇨🇩"],["K","Uzbekistan",3,"🇺🇿"],["K","Colombia",2,"🇨🇴"],
  ["L","England",1,"🏴"],["L","Croatia",2,"🇭🇷"],["L","Ghana",4,"🇬🇭"],["L","Panama",3,"🇵🇦"]
].map(([group,name,pot,flag]) => ({ id: slug(name), group, name, pot, flag }));

const FIXTURE_DATES = {
  "A-1-1":"2026-06-11","A-1-2":"2026-06-12","A-2-1":"2026-06-19","A-2-2":"2026-06-18","A-3-1":"2026-06-25","A-3-2":"2026-06-25",
  "B-1-1":"2026-06-12","B-1-2":"2026-06-13","B-2-1":"2026-06-18","B-2-2":"2026-06-18","B-3-1":"2026-06-24","B-3-2":"2026-06-24",
  "C-1-1":"2026-06-13","C-1-2":"2026-06-14","C-2-1":"2026-06-20","C-2-2":"2026-06-19","C-3-1":"2026-06-24","C-3-2":"2026-06-24",
  "D-1-1":"2026-06-13","D-1-2":"2026-06-14","D-2-1":"2026-06-19","D-2-2":"2026-06-20","D-3-1":"2026-06-26","D-3-2":"2026-06-26",
  "E-1-1":"2026-06-14","E-1-2":"2026-06-14","E-2-1":"2026-06-20","E-2-2":"2026-06-21","E-3-1":"2026-06-25","E-3-2":"2026-06-25",
  "F-1-1":"2026-06-14","F-1-2":"2026-06-15","F-2-1":"2026-06-20","F-2-2":"2026-06-21","F-3-1":"2026-06-25","F-3-2":"2026-06-25",
  "G-1-1":"2026-06-15","G-1-2":"2026-06-16","G-2-1":"2026-06-21","G-2-2":"2026-06-22","G-3-1":"2026-06-27","G-3-2":"2026-06-27",
  "H-1-1":"2026-06-15","H-1-2":"2026-06-15","H-2-1":"2026-06-21","H-2-2":"2026-06-21","H-3-1":"2026-06-27","H-3-2":"2026-06-27",
  "I-1-1":"2026-06-16","I-1-2":"2026-06-16","I-2-1":"2026-06-22","I-2-2":"2026-06-23","I-3-1":"2026-06-26","I-3-2":"2026-06-26",
  "J-1-1":"2026-06-17","J-1-2":"2026-06-17","J-2-1":"2026-06-22","J-2-2":"2026-06-23","J-3-1":"2026-06-28","J-3-2":"2026-06-28",
  "K-1-1":"2026-06-17","K-1-2":"2026-06-18","K-2-1":"2026-06-23","K-2-2":"2026-06-24","K-3-1":"2026-06-27","K-3-2":"2026-06-27",
  "L-1-1":"2026-06-17","L-1-2":"2026-06-17","L-2-1":"2026-06-23","L-2-2":"2026-06-23","L-3-1":"2026-06-27","L-3-2":"2026-06-27"
};

const state = loadState();
importSharedCup();
let currentView = state.drawn ? "home" : state.drawStarted ? "draw" : "setup";
let teamFilter = "All";
let editingMatch = null;
let editingTeam = null;
let editingStriker = null;
let drawTimer = null;
let recapDate = yesterdayISO();
let matchMode = "knockout";

if (state.drawn && Object.keys(state.goldenAssignments || {}).length !== STRIKERS.length) {
  const owners = shuffle([0,1,2,3]);
  state.goldenAssignments = Object.fromEntries(STRIKERS.map((striker,i) => [striker.id,owners[i]]));
  saveState();
}

function slug(value) {
  return String(value ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}

function yesterdayISO() {
  const date=new Date();
  date.setDate(date.getDate()-1);
  return localISODate(date);
}

function localISODate(value) {
  const date=new Date(value);
  if (Number.isNaN(date.getTime())) return String(value||"").slice(0,10);
  const year=date.getFullYear();
  const month=String(date.getMonth()+1).padStart(2,"0");
  const day=String(date.getDate()).padStart(2,"0");
  return `${year}-${month}-${day}`;
}

function paperWindowDate(value) {
  const date=new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const minutes=date.getHours()*60+date.getMinutes();
  if (minutes>=14*60) return localISODate(date);
  if (minutes<=5*60) {
    date.setDate(date.getDate()-1);
    return localISODate(date);
  }
  return "";
}

function loadState() {
  const fresh = {
    members: MEMBERS.map((name,i) => ({ id:i, name, color:COLORS[i] })),
    assignments: {}, drawn:false, results:{}, knockoutFixtures:{}, knockoutResults:{}, advancements:{}, apiKey:"",
    goldenAssignments:{}, goldenGoals:{}, drawStarted:false, ceremonyOrder:[], drawIndex:0,
    lastSync:null
  };
  try { return {...fresh, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")}; }
  catch { return fresh; }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function importSharedCup() {
  if (!location.hash.startsWith("#cup=")) return;
  try {
    const encoded=location.hash.slice(5).replace(/-/g,"+").replace(/_/g,"/");
    const bytes=Uint8Array.from(atob(encoded),char=>char.charCodeAt(0));
    const shared=JSON.parse(new TextDecoder().decode(bytes));
    if (shared.version !== 1 || !Array.isArray(shared.members) || Object.keys(shared.assignments || {}).length !== 48) return;
    const shareId=shared.shareId || encoded.slice(0,20);
    if (localStorage.getItem(`${STORAGE_KEY}-share-id`) === shareId) return;
    state.members=shared.members.map((name,i)=>({id:i,name:String(name).slice(0,18)||MEMBERS[i],color:COLORS[i]}));
    state.assignments=shared.assignments;
    state.goldenAssignments=shared.goldenAssignments || {};
    state.goldenGoals={}; state.results={}; state.knockoutFixtures={}; state.knockoutResults={}; state.advancements={};
    state.drawn=true; state.drawStarted=false; state.ceremonyOrder=[]; state.drawIndex=0; state.lastSync=null;
    localStorage.setItem(`${STORAGE_KEY}-share-id`,shareId);
    saveState();
    history.replaceState(null,"",location.pathname+location.search);
  } catch {}
}

function cupShareURL() {
  const payload={
    version:1,
    shareId:`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,
    members:state.members.map(member=>member.name),
    assignments:state.assignments,
    goldenAssignments:state.goldenAssignments
  };
  const bytes=new TextEncoder().encode(JSON.stringify(payload));
  let binary="";
  bytes.forEach(byte=>binary+=String.fromCharCode(byte));
  const encoded=btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  return `${location.origin}${location.pathname}#cup=${encoded}`;
}

function shuffle(items) {
  const a = [...items];
  for (let i=a.length-1;i>0;i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function prepareBalancedDraw() {
  const assignments = {};
  for (let block=0; block<3; block++) {
    const players = shuffle([0,1,2,3]);
    const shifts = shuffle([0,1,2,3]);
    for (let localGroup=0; localGroup<4; localGroup++) {
      const group = String.fromCharCode(65 + block*4 + localGroup);
      TEAMS.filter(t => t.group === group).forEach(team => {
        assignments[team.id] = players[(localGroup + shifts[team.pot-1]) % 4];
      });
    }
  }
  state.assignments = assignments;
  const goldenOwners = shuffle([0,1,2,3]);
  state.goldenAssignments = Object.fromEntries(STRIKERS.map((striker,i) => [striker.id,goldenOwners[i]]));
  const teamCeremony = Array.from({length:12}, (_,gi) => {
    const group = String.fromCharCode(65+gi);
    return shuffle(TEAMS.filter(team => team.group === group)).map(team => ({type:"team",id:team.id}));
  }).flat();
  state.ceremonyOrder = [...teamCeremony, ...shuffle(STRIKERS).map(striker => ({type:"striker",id:striker.id}))];
  state.drawIndex = 0;
  state.drawStarted = true;
  state.drawn = false;
  saveState();
}

function revealNext() {
  if (state.drawIndex >= state.ceremonyOrder.length) return;
  state.drawIndex += 1;
  if (state.drawIndex >= state.ceremonyOrder.length && drawTimer) {
    clearInterval(drawTimer);
    drawTimer = null;
  }
  saveState();
  render();
}

function finishDraw() {
  clearInterval(drawTimer);
  drawTimer = null;
  state.drawn = true;
  state.drawStarted = false;
  saveState();
  currentView = "home";
  render();
  scrollTo(0,0);
}

function fixtures() {
  const pairings = [[[0,1],[2,3]],[[0,2],[3,1]],[[3,0],[1,2]]];
  return Array.from({length:12}, (_,gi) => {
    const group = String.fromCharCode(65+gi);
    const teams = TEAMS.filter(t => t.group === group);
    return pairings.flatMap((round,ri) => round.map((pair,mi) => {
      const id=`${group}-${ri+1}-${mi+1}`;
      return {id, group, round:ri+1, date:FIXTURE_DATES[id], home:teams[pair[0]], away:teams[pair[1]]};
    }));
  }).flat();
}

function owner(team) {
  return state.members[state.assignments[team.id]];
}

function scoreTeam(team) {
  let points = 0;
  fixtures().forEach(match => {
    const result = state.results[match.id];
    if (!result || result.home === "" || result.away === "") return;
    const isHome = match.home.id === team.id;
    const isAway = match.away.id === team.id;
    if (!isHome && !isAway) return;
    const opponent = isHome ? match.away : match.home;
    points += matchPoints(team, opponent, Number(isHome ? result.home : result.away), Number(isHome ? result.away : result.home));
  });
  Object.values(state.knockoutResults || {}).forEach(match => {
    const isHome = match.home === team.id;
    const isAway = match.away === team.id;
    if (!isHome && !isAway) return;
    const opponent = TEAMS.find(t => t.id === (isHome ? match.away : match.home));
    points += matchPoints(team, opponent, Number(isHome ? match.homeScore : match.awayScore), Number(isHome ? match.awayScore : match.homeScore));
  });
  const stages = ["r32","r16","qf","sf","final","winner"];
  const bonuses = [3,4,5,6,8,10];
  stages.forEach((stage,i) => { if (state.advancements[team.id]?.[stage]) points += bonuses[i]; });
  return points;
}

function matchPoints(team, opponent, gf, ga) {
  let points = gf > ga ? 5 : gf === ga ? 2 : 0;
  points += Math.min(gf, 4);
  if (ga === 0) points += 1;
  if (gf > ga && opponent && team.pot > opponent.pot) points += 2;
  return points;
}

function pointBreakdown(team, opponent, gf, ga) {
  const items=[];
  if (gf > ga) items.push({label:"Match win",points:5});
  if (gf === ga) items.push({label:"Match draw",points:2});
  if (gf > 0) items.push({label:`${Math.min(gf,4)} goal${Math.min(gf,4)===1?"":"s"}`,points:Math.min(gf,4)});
  if (ga === 0) items.push({label:"Clean sheet",points:1});
  if (gf > ga && opponent && team.pot > opponent.pot) items.push({label:"Upset bonus",points:2});
  return items;
}

function datedCompletedMatches() {
  const groupMatches=fixtures().flatMap(match => {
    const result=state.results[match.id];
    if (!result || result.home === "" || result.away === "") return [];
    return [{
      ...match,
      date:result.date||match.date,
      recapDate:result.recapDate||result.date||match.date,
      homeScore:Number(result.home),
      awayScore:Number(result.away),
      stage:`Group ${match.group}`
    }];
  });
  const knockoutMatches=Object.entries(state.knockoutResults || {}).flatMap(([id,result]) => {
    const home=TEAMS.find(team=>team.id===result.home), away=TEAMS.find(team=>team.id===result.away);
    if (!home || !away || !result.date) return [];
    return [{id:`ko-${id}`,date:result.date,recapDate:result.recapDate||result.date,home,away,homeScore:Number(result.homeScore),awayScore:Number(result.awayScore),stage:stageLabel(result.stage)}];
  });
  return [...groupMatches,...knockoutMatches].sort((a,b)=>a.date.localeCompare(b.date));
}

function stageLabel(stage="") {
  return ({LAST_32:"Last 32",ROUND_OF_32:"Last 32",LAST_16:"Last 16",ROUND_OF_16:"Last 16",QUARTER_FINALS:"Quarter-final",SEMI_FINALS:"Semi-final",THIRD_PLACE:"Third place",FINAL:"Final"})[stage] || "Knockout";
}

function canonicalStage(stage="") {
  return ({ROUND_OF_32:"LAST_32",ROUND_OF_16:"LAST_16"})[stage]||stage;
}

function knockoutFixtures() {
  return Object.values(state.knockoutFixtures||{}).sort((a,b)=>String(a.utcDate||"").localeCompare(String(b.utcDate||"")));
}

function fixtureDateLabel(value) {
  const date=new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
}

function fixtureTimeLabel(value) {
  const date=new Date(value);
  if (Number.isNaN(date.getTime())) return "TBC";
  return date.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
}

function dailyRecap(date) {
  const matches=datedCompletedMatches().filter(match=>match.recapDate===date);
  const members=state.members.map(member=>({...member,points:0,entries:[]}));
  matches.forEach(match => {
    [[match.home,match.away,match.homeScore,match.awayScore],[match.away,match.home,match.awayScore,match.homeScore]].forEach(([team,opponent,gf,ga]) => {
      const items=pointBreakdown(team,opponent,gf,ga);
      const points=items.reduce((sum,item)=>sum+item.points,0);
      const member=members.find(item=>item.id===state.assignments[team.id]);
      if (!member || !points) return;
      member.points+=points;
      member.entries.push({team,opponent,gf,ga,points,items});
    });
  });
  return {matches,members:members.sort((a,b)=>b.points-a.points)};
}

function memberScore(memberId) {
  return memberTeamScore(memberId) + memberGoldenScore(memberId);
}

function memberTeamScore(memberId) {
  return TEAMS.filter(t => state.assignments[t.id] === memberId).reduce((sum,t) => sum + scoreTeam(t), 0);
}

function memberGoldenScore(memberId) {
  return STRIKERS.filter(s => state.goldenAssignments[s.id] === memberId)
    .reduce((sum,s) => sum + Math.min(Number(state.goldenGoals[s.id] || 0), GOLDEN_GOAL_CAP), 0);
}

function avatarMarkup(member,className="") {
  const src=MEMBER_AVATARS[slug(member.name)];
  const initials=member.name.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join("").toUpperCase()||String(member.id+1);
  return src ? `<img class="family-avatar ${className}" src="${src}" alt="${escapeHtml(member.name)} caricature">`
    : `<div class="family-avatar avatar-initials ${className}" style="--member:${member.color}">${escapeHtml(initials)}</div>`;
}

function teamFormRating(team) {
  let wins=0,draws=0,gf=0,ga=0;
  fixtures().forEach(match=>{
    const result=state.results[match.id];
    if (!result || result.home==="" || result.away==="") return;
    const isHome=match.home.id===team.id, isAway=match.away.id===team.id;
    if (!isHome&&!isAway) return;
    const scored=Number(isHome?result.home:result.away), conceded=Number(isHome?result.away:result.home);
    gf+=scored; ga+=conceded;
    if (scored>conceded) wins++;
    else if (scored===conceded) draws++;
  });
  return wins*4+draws*1.5+(gf-ga)*.7;
}

function teamProjectionRating(team) {
  const odds=OUTRIGHT_ODDS[team.name]||1001;
  return Math.max(28,Math.min(98,105-Math.log(odds)*11+teamFormRating(team)));
}

function knockoutWinnerId(match) {
  if (match.winner==="HOME_TEAM") return match.home;
  if (match.winner==="AWAY_TEAM") return match.away;
  if (Number(match.homeScore)>Number(match.awayScore)) return match.home;
  if (Number(match.awayScore)>Number(match.homeScore)) return match.away;
  if (Number(match.penaltyHome)>Number(match.penaltyAway)) return match.home;
  if (Number(match.penaltyAway)>Number(match.penaltyHome)) return match.away;
  return "";
}

function aliveTeams() {
  const firstRound=knockoutFixtures().filter(match=>canonicalStage(match.stage)==="LAST_32");
  const entrants=new Set(firstRound.flatMap(match=>[match.home,match.away]));
  if (!entrants.size) TEAMS.filter(team=>state.advancements[team.id]?.r32).forEach(team=>entrants.add(team.id));
  Object.values(state.knockoutResults||{}).forEach(match=>{
    const winner=knockoutWinnerId(match);
    if (!winner) return;
    entrants.delete(winner===match.home?match.away:match.home);
    entrants.add(winner);
  });
  return TEAMS.filter(team=>entrants.has(team.id));
}

function projectionSeed() {
  const source=JSON.stringify({
    group:state.results,
    knockout:state.knockoutResults,
    golden:state.goldenGoals
  });
  let hash=2166136261;
  for (let i=0;i<source.length;i++) {
    hash^=source.charCodeAt(i);
    hash=Math.imul(hash,16777619);
  }
  return hash>>>0;
}

function seededRandom(seed) {
  let value=seed>>>0;
  return () => {
    value+=0x6D2B79F5;
    let result=value;
    result=Math.imul(result^(result>>>15),result|1);
    result^=result+Math.imul(result^(result>>>7),result|61);
    return ((result^(result>>>14))>>>0)/4294967296;
  };
}

function poisson(lambda,random) {
  const limit=Math.exp(-lambda);
  let product=1,count=0;
  do { count++; product*=random(); } while (product>limit&&count<9);
  return count-1;
}

function projectSweepstake() {
  const members=state.members.map(member=>({...member,current:memberScore(member.id),wins:0,total:0}));
  const alive=aliveTeams();
  const finished=Object.values(state.knockoutResults||{});
  const averageRating=alive.length ? alive.reduce((sum,team)=>sum+teamProjectionRating(team),0)/alive.length : 60;
  const progression=[4,5,6,8,10];
  const simulations=2500;
  const random=seededRandom(projectionSeed());

  for (let simulation=0;simulation<simulations;simulation++) {
    const scores=members.map(member=>member.current);
    const simulatedGolden=Object.fromEntries(STRIKERS.map(striker=>[striker.id,Number(state.goldenGoals[striker.id]||0)]));
    alive.forEach(team=>{
      const ownerId=state.assignments[team.id];
      if (!Number.isInteger(ownerId)) return;
      const rating=teamProjectionRating(team);
      const completed=finished.filter(match=>match.home===team.id||match.away===team.id).length;
      const remaining=Math.max(0,5-completed);
      for (let round=0;round<remaining;round++) {
        const opponentRating=averageRating+round*2;
        const winChance=1/(1+Math.exp((opponentRating-rating)/13));
        const won=random()<winChance;
        let goalsFor=poisson(.65+rating/75,random);
        let goalsAgainst=poisson(.7+opponentRating/82,random);
        if (won&&goalsFor<=goalsAgainst) goalsFor=goalsAgainst+1;
        if (!won&&goalsAgainst<=goalsFor) goalsAgainst=goalsFor+1;
        scores[ownerId]+=(won?5:0)+Math.min(goalsFor,4)+(goalsAgainst===0?1:0)+(won&&team.pot>=3?2:0);

        const striker=STRIKERS.find(item=>item.team===team.name);
        if (striker&&simulatedGolden[striker.id]<GOLDEN_GOAL_CAP&&random()<.42) {
          simulatedGolden[striker.id]++;
          const strikerOwner=state.goldenAssignments[striker.id];
          if (Number.isInteger(strikerOwner)) scores[strikerOwner]++;
        }

        if (!won) break;
        scores[ownerId]+=progression[Math.min(completed+round,progression.length-1)];
      }
    });

    const best=Math.max(...scores);
    const winners=scores.map((score,index)=>score===best?index:-1).filter(index=>index>=0);
    members[winners[Math.floor(random()*winners.length)]].wins++;
    scores.forEach((score,index)=>members[index].total+=score);
  }

  return members.map(member=>({
    ...member,
    chance:member.wins/simulations*100,
    projected:member.total/simulations,
    aliveTeams:alive.filter(team=>state.assignments[team.id]===member.id).length
  })).sort((a,b)=>b.chance-a.chance||b.projected-a.projected);
}

function forecastView() {
  const finalResult=Object.values(state.knockoutResults||{}).find(match=>canonicalStage(match.stage)==="FINAL"&&match.status==="FINISHED");
  if (finalResult) return celebrationView();
  const ranking=projectSweepstake();
  const podium=[ranking[1],ranking[0],ranking[2]].filter(Boolean);
  const fourth=ranking[3];
  const completed=Object.keys(state.knockoutResults||{}).length;
  return `<main class="forecast-page">
    <section class="forecast-hero"><div><p class="eyebrow">Live sweepstake forecast</p><h1>Who has the<br>best route?</h1><p class="lede">A live projection combining current family points, market strength, tournament form and every team still standing.</p></div><div class="forecast-stamp"><strong>${completed+72}</strong><span>results modelled</span></div></section>
    <div class="forecast-status"><i></i><strong>Updated with the latest result feed</strong><span>2,500 remaining-tournament simulations</span></div>
    <section class="projection-podium">${podium.map((entry,index)=>projectionPodiumCard(entry,index===1?1:index===0?2:3)).join("")}</section>
    ${fourth?`<article class="chasing-card" style="--member:${fourth.color}">${avatarMarkup(fourth,"small")}<div><p class="eyebrow">Still in the hunt</p><h3>${escapeHtml(fourth.name)}</h3><span>${fourth.aliveTeams} team${fourth.aliveTeams===1?"":"s"} still alive · projected ${fourth.projected.toFixed(0)} pts</span></div><strong>${formatChance(fourth.chance)}</strong></article>`:""}
    <article class="forecast-note"><strong>How the forecast works</strong><p>Current scores are locked in. Remaining matches are simulated using an outright-odds strength baseline, group-stage form, seed level, surviving teams and progression bonuses. It is a family-game forecast, not betting advice.</p></article>
  </main>`;
}

function projectionPodiumCard(entry,place) {
  return `<article class="projection-place place-${place}" style="--member:${entry.color}">
    <div class="podium-medal">${place}</div>${place===1?`<div class="projection-crown">♛</div>`:""}
    ${avatarMarkup(entry)}<h2>${escapeHtml(entry.name)}</h2>
    <div class="win-chance"><strong>${formatChance(entry.chance)}</strong><span>projected chance</span></div>
    <p>${entry.aliveTeams} team${entry.aliveTeams===1?"":"s"} alive · ${entry.projected.toFixed(0)} projected pts</p>
    <div class="podium-block"><span>${place===1?"Forecast leader":place===2?"Second favourite":"Third favourite"}</span></div>
  </article>`;
}

function formatChance(value) {
  if (value>0&&value<1) return "<1%";
  return `${Math.round(value)}%`;
}

function celebrationView() {
  const ranking=state.members.map(member=>({...member,score:memberScore(member.id)})).sort((a,b)=>b.score-a.score);
  const podium=[ranking[1],ranking[0],ranking[2]].filter(Boolean);
  const fourth=ranking[3];
  return `<main class="celebration-page">
    <div class="fireworks" aria-hidden="true">${Array.from({length:12},(_,index)=>`<i style="--i:${index}"></i>`).join("")}</div>
    <section class="champion-banner"><p class="eyebrow">The final whistle</p><div class="champion-crown">♛</div><h1>${escapeHtml(ranking[0].name)}<br><span>wins the sweepstake!</span></h1><p>${ranking[0].score} points and family bragging rights until the next World Cup.</p></section>
    <section class="projection-podium final-podium">${podium.map((entry,index)=>finalPodiumCard(entry,index===1?1:index===0?2:3)).join("")}</section>
    ${fourth?`<article class="better-luck" style="--member:${fourth.color}"><div class="sad-face">☹</div>${avatarMarkup(fourth,"small")}<div><p class="eyebrow">Fourth place</p><h2>Bad luck, ${escapeHtml(fourth.name)}.</h2><p>${fourth.score} points. Better luck next time.</p></div></article>`:""}
  </main>`;
}

function finalPodiumCard(entry,place) {
  return `<article class="projection-place place-${place}" style="--member:${entry.color}">${place===1?`<div class="projection-crown">♛</div>`:""}<div class="podium-medal">${place}</div>${avatarMarkup(entry)}<h2>${escapeHtml(entry.name)}</h2><div class="win-chance"><strong>${entry.score}</strong><span>final points</span></div><div class="podium-block"><span>${place===1?"Champion":place===2?"Runner-up":"Third place"}</span></div></article>`;
}

function topbar() {
  return `<header class="topbar">
    <div class="brand"><div class="brand-mark">◆</div><div>Pandya-Smith<small>Family World Cup Super Sweepstake</small></div></div>
    ${state.drawn ? `<div class="topbar-status"><div class="family-stack">${state.members.map(member=>avatarMarkup(member,"header-avatar")).join("")}</div><div class="sync-pill"><i></i>${state.lastSync ? `Updated ${new Date(state.lastSync).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}` : "Ready for kick-off"}</div></div>` : ""}
  </header>`;
}

function nav() {
  if (!state.drawn) return "";
  const items = [["home","▤","Table"],["forecast","♛","Forecast"],["recap","▰","Paper"],["teams","◉","Teams"],["matches","▦","Matches"],["rules","✦","Scoring"],["settings","⚙","More"]];
  return `<nav class="nav">${items.map(([id,icon,label]) => `<button data-view="${id}" class="${currentView===id?"active":""}"><span>${icon}</span>${label}</button>`).join("")}</nav>`;
}

function setupView() {
  return `<main><section class="setup-card card">
    <p class="eyebrow">A family tournament</p>
    <h1>48 teams.<br>Four of you.<br>One winner.</h1>
    <p class="lede">A fair, lively sweepstake designed to stay interesting right through to the final.</p>
    <div class="name-grid">${state.members.map((m,i) => `<div class="field"><label>FAMILY MEMBER ${i+1}</label><input data-member="${i}" value="${m.name===MEMBERS[i]?"":escapeHtml(m.name)}" placeholder="Enter a name" maxlength="18" autocomplete="off"></div>`).join("")}</div>
    <div class="fair-note"><b>✓</b><span><strong>Built-in fair draw.</strong> Everyone receives one team from every group and exactly three teams from each seeding pot.</span></div>
    <button class="primary" id="continue-draw">Continue to the draw</button>
  </section></main>`;
}

function drawView() {
  if (!state.drawStarted) return `<main><section class="draw-stage">
    <p class="eyebrow">The balanced draw</p>
    <h1>Ready when<br>you are.</h1>
    <p class="lede" style="margin-left:auto;margin-right:auto">Forty-eight team balls. Four special Golden Boot balls. Every reveal finds its owner in front of the whole family.</p>
    <div class="hat-scene intro"><div class="hat-stars">✦ · ✦</div><div class="draw-ball">?</div><div class="hat">⌒</div></div>
    <button class="primary" id="run-draw">Open the draw ceremony</button>
  </section></main>`;

  const revealed = state.ceremonyOrder.slice(0,state.drawIndex);
  const current = revealed[revealed.length-1];
  const complete = state.drawIndex >= state.ceremonyOrder.length;
  const isGolden = current?.type === "striker";
  const subject = current ? (isGolden ? STRIKERS.find(s=>s.id===current.id) : TEAMS.find(t=>t.id===current.id)) : null;
  const member = subject ? state.members[isGolden ? state.goldenAssignments[subject.id] : state.assignments[subject.id]] : null;
  const teamNumber = revealed.filter(item=>item.type==="team").length;
  const goldenNumber = revealed.filter(item=>item.type==="striker").length;
  const upcomingGroup = TEAMS.find(t=>t.id===state.ceremonyOrder[state.drawIndex]?.id)?.group;
  const revealedTeamIds = new Set(revealed.filter(item=>item.type==="team").map(item=>item.id));
  const latestTeamId = current?.type === "team" ? current.id : null;
  return `<main class="ceremony-main"><section class="ceremony-stage ${isGolden?"golden-stage":""}">
    <div class="ceremony-head"><div><p class="eyebrow">${isGolden ? "Golden Boot draw" : upcomingGroup ? `Drawing Group ${upcomingGroup}` : "The balanced draw"}</p>
    <h2>${isGolden ? `${goldenNumber} of 4 special picks` : `${teamNumber} of 48 teams`}</h2></div><div class="draw-progress"><span style="width:${(state.drawIndex/state.ceremonyOrder.length)*100}%"></span></div></div>
    <div class="reveal-theatre">
      <div class="hat-scene ${subject?"revealed":""}"><div class="hat-stars">✦ · ✦</div><div class="draw-ball">${subject ? subject.flag : "?"}</div><div class="hat">⌒</div></div>
      ${subject ? `<article class="reveal-card ${isGolden?"golden-reveal":""}" style="--member:${member.color}">
        <div class="reveal-kicker">${isGolden ? "Golden Boot pick" : `Group ${subject.group} · Pot ${subject.pot}`}</div>
        <div class="reveal-flag">${subject.flag}</div><h1>${subject.name}</h1>${isGolden?`<p>${subject.team} · 1 point per goal</p>`:""}
        <div class="allocated-to">${avatarMarkup(member,"allocation-avatar")}<span>goes to <strong>${escapeHtml(member.name)}</strong></span></div>
      </article>` : `<div class="waiting-card"><strong>The hat is ready.</strong><span>Tap below to reveal the first team.</span></div>`}
    </div>
    <div class="ceremony-controls">${complete ? `<button class="primary" id="finish-draw">See the family league</button>` :
      `<button class="primary" id="reveal-next">${state.drawIndex ? "Draw the next ball" : "Draw the first ball"}</button><button class="secondary" id="auto-draw">Auto draw</button><button class="text-button" id="skip-draw">Skip ceremony</button>`}</div>
    <div class="draw-board-head"><div><p class="eyebrow">The family squads</p><h2>Watch the teams stack up</h2></div><span>${teamNumber} / 48 allocated</span></div>
    <div class="family-draw-board">${state.members.map(member => {
      const memberTeams=TEAMS.filter(team=>state.assignments[team.id]===member.id);
      const visible=memberTeams.filter(team=>revealedTeamIds.has(team.id));
      const striker=STRIKERS.find(item=>state.goldenAssignments[item.id]===member.id && revealed.some(entry=>entry.type==="striker"&&entry.id===item.id));
      return `<article class="draw-family-card" style="--member:${member.color}">
        <header><div>${avatarMarkup(member,"draw-avatar")}<strong>${escapeHtml(member.name)}</strong></div><b>${visible.length}<small>/12</small></b></header>
        <div class="draw-team-slots">${memberTeams.map(team => revealedTeamIds.has(team.id)
          ? `<div class="draw-team-token ${team.id===latestTeamId?"just-drawn":""}" title="${team.name}"><span>${team.flag}</span><small>${team.name}</small></div>`
          : `<div class="draw-team-token empty-token"><span>·</span></div>`).join("")}</div>
        <div class="draw-golden-slot ${striker?"filled":""}">${striker ? `<span>${striker.flag}</span><b>${striker.name}</b>` : `<span>★</span><b>Golden Boot pick</b>`}</div>
      </article>`;
    }).join("")}</div>
  </section></main>`;
}

function homeView() {
  const ranking = state.members.map(m => ({...m, score:memberScore(m.id)})).sort((a,b)=>b.score-a.score);
  const played = Object.values(state.results).filter(r => r.home !== "" && r.away !== "").length + Object.keys(state.knockoutResults || {}).length;
  const nextKnockout=knockoutFixtures().filter(match=>match.status!=="FINISHED").slice(0,4);
  const nextGroup=fixtures().filter(m => !state.results[m.id] || state.results[m.id].home === "").slice(0,4);
  return `<main>
    <section class="hero"><div class="hero-line"><div><p class="eyebrow">The family league</p><h1>${played ? "Every point<br>counts." : "Game on."}</h1><p class="lede">${played ? `${played} matches played. The table updates with every result.` : "Twelve teams and one Golden Boot striker each. Now the football decides it."}</p></div><div class="hero-stat"><strong>${played}/104</strong><span>matches played</span></div></div></section>
    <div class="grid score-grid">${ranking.map((m,i) => scoreCard(m,i)).join("")}</div>
    <div class="section-head"><div><h2>League table</h2><p>Team points plus the small Golden Boot bonus.</p></div></div>
    <div class="card league-table">
      <div class="league-row league-header"><span>Pos</span><span>Player</span><span>Teams</span><span>Golden</span><span>Pts</span></div>
      ${ranking.map((m,i)=>`<div class="league-row"><span class="league-pos">${i+1}</span><span class="league-name">${avatarMarkup(m,"table-avatar")}<b>${escapeHtml(m.name)}</b></span><span>${memberTeamScore(m.id)}</span><span class="gold-cell">+${memberGoldenScore(m.id)}</span><strong>${m.score}</strong></div>`).join("")}
    </div>
    <div class="section-head"><div><h2>Golden Boot race</h2><p>One point per goal, capped at six per striker.</p></div></div>
    <div class="grid golden-grid">${STRIKERS.map(strikerCard).join("")}</div>
    <article class="morning-paper-teaser">
      <div><p class="eyebrow">The Morning Paper</p><h2>Yesterday’s family headlines</h2><p>A match-by-match account of who scored what, delivered in one tidy page.</p></div>
      <button class="secondary" data-view="recap">Read the recap</button>
    </article>
    <div class="section-head"><div><h2>${nextKnockout.length ? "Knockout matches coming up" : played ? "Coming up" : "Opening fixtures"}</h2><p>${nextKnockout.length ? "The road to the final is now live." : "Tap a group match to add or change the score."}</p></div><button class="text-button" data-view="matches">Full knockout path</button></div>
    <div class="${nextKnockout.length?"knockout-home-grid":"match-list"}">${nextKnockout.length ? nextKnockout.map(knockoutFixtureCard).join("") : nextGroup.map(matchCard).join("")}</div>
  </main>`;
}

function scoreCard(member, rank) {
  const teams = TEAMS.filter(t => state.assignments[t.id] === member.id);
  const active = teams.filter(t => !state.advancements[t.id]?.eliminated).length;
  return `<article class="card score-card ${rank===0?"leader":""}" style="--member:${member.color}">
    <div class="score-card-top">${avatarMarkup(member,"score-avatar")}<div class="rank">${rank===0 ? "Leading" : `#${rank+1}`}</div></div>
    <div class="member-name">${escapeHtml(member.name)}</div>
    <div class="points">${member.score}<small> PTS</small></div>
    <div class="mini-teams">${active} teams · ${memberGoldenScore(member.id)} golden bonus</div>
  </article>`;
}

function strikerCard(striker) {
  const member=state.members[state.goldenAssignments[striker.id]];
  const goals=Number(state.goldenGoals[striker.id]||0);
  return `<article class="card striker-card" data-striker="${striker.id}" style="--member:${member.color}">
    <div class="striker-flag">${striker.flag}</div><div><div class="pot-tag">GOLDEN BOOT PICK</div><h3>${striker.name}</h3><p>${escapeHtml(member.name)} · ${striker.team}</p></div>
    ${avatarMarkup(member,"owner-avatar")}<div class="goal-count"><strong>${goals}</strong><span>goals</span></div>
  </article>`;
}

function recapView() {
  const available=[...new Set(datedCompletedMatches().map(match=>match.recapDate))].filter(Boolean).sort().reverse();
  const recap=dailyRecap(recapDate);
  const leaders=recap.members.filter(member=>member.points===recap.members[0]?.points && member.points>0);
  const dateLabel=new Date(`${recapDate}T12:00:00`).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
  const headline=leaders.length===1 ? `${leaders[0].name} wins the day` : leaders.length>1 ? `${leaders.map(m=>m.name).join(" & ")} share the honours` : "A quiet day at the Cup";
  return `<main class="paper-page">
    <section class="paper-masthead"><div class="paper-rule"></div><p>Pandya-Smith Super Sweepstake · Morning Edition</p><h1>The Morning<br>Paper</h1><div class="paper-date">${dateLabel}</div><div class="paper-rule"></div></section>
    <div class="recap-date-bar"><button class="secondary" id="previous-day">←</button><input id="recap-date" type="date" value="${recapDate}"><button class="secondary" id="next-day">→</button></div>
    ${recap.matches.length ? `<section class="paper-lead"><p class="eyebrow">${recap.matches.length} match${recap.matches.length===1?"":"es"} reviewed · 2pm–5am edition</p><h2>${escapeHtml(headline)}.</h2><p>${leaders.length===1 ? `${escapeHtml(leaders[0].name)} collected ${leaders[0].points} points from the evening’s football.` : leaders.length>1 ? `The leading score was ${leaders[0].points} points apiece.` : "No family points were awarded."}</p></section>
      <div class="daily-podium">${recap.members.map((member,i)=>`<article class="${i===0&&member.points?"day-winner":""}" style="--member:${member.color}"><span>${i+1}</span>${avatarMarkup(member,"paper-avatar")}<div><b>${escapeHtml(member.name)}</b><small>${member.entries.length} scoring team${member.entries.length===1?"":"s"}</small></div><strong>+${member.points}</strong></article>`).join("")}</div>
      <div class="paper-columns">
        <section><div class="section-head"><div><h2>Match reports</h2></div></div>${recap.matches.map(recapMatchCard).join("")}</section>
        <aside><div class="section-head"><div><h2>Points ledger</h2></div></div>${recap.members.map(memberLedger).join("")}</aside>
      </div>` : `<section class="card no-paper"><div class="paper-ball">⚽</div><h2>No results for this edition</h2><p>No completed matches are saved for ${dateLabel}. Choose a match day below, or return tomorrow morning.</p>${available.length?`<div class="available-days">${available.slice(0,8).map(date=>`<button class="chip" data-recap-date="${date}">${new Date(`${date}T12:00:00`).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</button>`).join("")}</div>`:""}</section>`}
  </main>`;
}

function recapMatchCard(match) {
  const homeMember=owner(match.home), awayMember=owner(match.away);
  const homePoints=pointBreakdown(match.home,match.away,match.homeScore,match.awayScore).reduce((sum,item)=>sum+item.points,0);
  const awayPoints=pointBreakdown(match.away,match.home,match.awayScore,match.homeScore).reduce((sum,item)=>sum+item.points,0);
  return `<article class="paper-match"><div class="paper-stage">${match.stage}</div><div class="paper-score"><span>${match.home.flag} ${match.home.name}</span><strong>${match.homeScore}–${match.awayScore}</strong><span>${match.away.name} ${match.away.flag}</span></div>
    <div class="paper-awards"><span style="--member:${homeMember.color}">${escapeHtml(homeMember.name)} +${homePoints}</span><span style="--member:${awayMember.color}">${escapeHtml(awayMember.name)} +${awayPoints}</span></div></article>`;
}

function memberLedger(member) {
  return `<article class="member-ledger" style="--member:${member.color}"><header>${avatarMarkup(member,"ledger-avatar")}<h3>${escapeHtml(member.name)}</h3><strong>+${member.points}</strong></header>
    ${member.entries.length ? member.entries.map(entry=>`<div class="ledger-entry"><div><b>${entry.team.flag} ${entry.team.name}</b><small>${entry.gf}–${entry.ga} vs ${entry.opponent.name}</small></div><strong>+${entry.points}</strong><p>${entry.items.map(item=>`${item.label} +${item.points}`).join(" · ")}</p></div>`).join("") : `<p class="no-score">No points on this match day.</p>`}</article>`;
}

function teamsView() {
  const filters = ["All","Pot 1","Pot 2","Pot 3","Pot 4",...state.members.map(m=>m.name)];
  const shown = TEAMS.filter(t => teamFilter==="All" || teamFilter===`Pot ${t.pot}` || owner(t)?.name===teamFilter);
  return `<main><section class="hero"><p class="eyebrow">The full draw</p><h1>Your teams.</h1><p class="lede">Every group is shared by all four players. That means every group match has something riding on it.</p></section>
    <div class="filter-row">${filters.map(f=>`<button class="chip ${teamFilter===f?"active":""}" data-filter="${escapeHtml(f)}">${escapeHtml(f)}</button>`).join("")}</div>
    <div class="grid team-grid">${shown.map(teamCard).join("")}</div>
  </main>`;
}

function teamCard(team) {
  const m = owner(team);
  return `<article class="card team-card" data-team="${team.id}"><div class="team-top"><div class="team-flag">${team.flag}</div><div class="pot-tag">POT ${team.pot}</div></div>
    <h3>${team.name}</h3><div class="team-meta">Group ${team.group} · ${scoreTeam(team)} points</div>
    <div class="owner">${avatarMarkup(m,"team-owner-avatar")}<span>${escapeHtml(m.name)}</span></div></article>`;
}

function matchesView() {
  return `<main><section class="hero"><p class="eyebrow">Results centre</p><h1>${matchMode==="knockout"?"The road<br>to the final.":"Match by match."}</h1><p class="lede">${matchMode==="knockout"?"Every knockout fixture, family owner and progression bonus in one place. Times are shown for this device.":"The complete group-stage archive in date order."}</p></section>
    <div class="match-mode-tabs"><button data-match-mode="knockout" class="${matchMode==="knockout"?"active":""}">Knockout path</button><button data-match-mode="groups" class="${matchMode==="groups"?"active":""}">Group stage</button></div>
    ${matchMode==="knockout" ? knockoutPathView() : groupMatchesView()}
  </main>`;
}

function groupMatchesView() {
  const all = fixtures().map(match=>({...match,date:state.results[match.id]?.date||match.date}))
    .sort((a,b) => a.date.localeCompare(b.date) || a.group.localeCompare(b.group) || a.id.localeCompare(b.id));
  return `<div class="match-list">${all.map((m,i) => `${i===0 || all[i-1].date!==m.date ? `<div class="section-head"><div><h3>${new Date(`${m.date}T12:00:00`).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</h3></div></div>`:""}${matchCard(m)}`).join("")}</div>`;
}

function knockoutPathView() {
  const all=knockoutFixtures();
  const activeIndex=Math.max(0,KNOCKOUT_STAGES.findIndex(stage=>all.some(match=>canonicalStage(match.stage)===stage.id&&match.status!=="FINISHED")));
  return `<section class="knockout-path">
    <div class="round-road" aria-label="Knockout rounds">${KNOCKOUT_STAGES.map((stage,index)=>{
      const known=all.filter(match=>canonicalStage(match.stage)===stage.id).length;
      return `<article class="round-stop ${known?"ready":""} ${index===activeIndex?"current":""}"><span>${stage.short}</span><div><strong>${stage.label}</strong><small>${stage.dates}</small></div><b>${known||stage.matches}</b></article>`;
    }).join("")}</div>
    ${KNOCKOUT_STAGES.map(stage=>knockoutRoundSection(stage,all)).join("")}
    ${knockoutThirdPlaceSection(all)}
  </section>`;
}

function knockoutRoundSection(stage,all) {
  const matches=all.filter(match=>canonicalStage(match.stage)===stage.id);
  return `<section class="knockout-round ${matches.length?"has-fixtures":""}">
    <header class="knockout-round-head"><div><p class="eyebrow">${stage.short} · ${stage.dates}</p><h2>${stage.label}</h2></div><div class="round-stake">Winner reaches ${stage.next}<strong>+${stage.bonus} progression pts</strong></div></header>
    ${matches.length ? `<div class="knockout-grid">${matches.map(knockoutFixtureCard).join("")}</div>` : `<div class="knockout-waiting"><span>${stage.short}</span><div><strong>Route awaiting winners</strong><p>Fixtures will appear automatically as the previous round is completed.</p></div></div>`}
  </section>`;
}

function knockoutThirdPlaceSection(all) {
  const matches=all.filter(match=>match.stage==="THIRD_PLACE");
  if (!matches.length) return "";
  return `<section class="knockout-round"><header class="knockout-round-head"><div><p class="eyebrow">18 Jul</p><h2>Third-place play-off</h2></div></header><div class="knockout-grid">${matches.map(knockoutFixtureCard).join("")}</div></section>`;
}

function knockoutFixtureCard(match) {
  const home=TEAMS.find(team=>team.id===match.home), away=TEAMS.find(team=>team.id===match.away);
  if (!home || !away) return "";
  const homeOwner=owner(home), awayOwner=owner(away);
  const finished=match.status==="FINISHED";
  const live=["IN_PLAY","PAUSED","EXTRA_TIME","PENALTY_SHOOTOUT"].includes(match.status);
  const score=finished||live ? `${match.homeScore ?? "–"}  ${match.awayScore ?? "–"}` : fixtureTimeLabel(match.utcDate);
  const status=finished ? "Full time" : live ? "Live" : fixtureDateLabel(match.utcDate);
  return `<article class="knockout-fixture ${finished?"finished":live?"live":""}">
    <header><span>${stageLabel(match.stage)}</span><strong>${status}</strong></header>
    <div class="knockout-team"><div><span class="ko-flag">${home.flag}</span><b>${home.name}</b></div><span class="ko-owner" style="--member:${homeOwner.color}">${avatarMarkup(homeOwner,"micro-avatar")}<span>${escapeHtml(homeOwner.name)}</span></span></div>
    <div class="knockout-score">${score}</div>
    <div class="knockout-team"><div><span class="ko-flag">${away.flag}</span><b>${away.name}</b></div><span class="ko-owner" style="--member:${awayOwner.color}">${avatarMarkup(awayOwner,"micro-avatar")}<span>${escapeHtml(awayOwner.name)}</span></span></div>
    ${finished&&match.penaltyHome!=null ? `<div class="penalty-note">${match.penaltyHome}–${match.penaltyAway} on penalties</div>` : ""}
  </article>`;
}

function matchCard(match) {
  const result = state.results[match.id];
  const homeOwner = owner(match.home), awayOwner = owner(match.away);
  const score = result && result.home !== "" ? `${result.home} – ${result.away}` : "vs";
  return `<article class="card match-card" data-match="${match.id}">
    <div class="team-side"><span class="flag">${match.home.flag}</span><span>${match.home.name}</span>${avatarMarkup(homeOwner,"micro-avatar")}</div>
    <div class="score-box"><strong>${score}</strong><span>Group ${match.group}</span></div>
    <div class="team-side away">${avatarMarkup(awayOwner,"micro-avatar")}<span>${match.away.name}</span><span class="flag">${match.away.flag}</span></div>
  </article>`;
}

function rulesView() {
  const scoring = [["Match win","+5"],["Match draw","+2"],["Each team goal (max 4)","+1"],["Clean sheet","+1"],["Beat a higher seed","+2"],["Golden Boot player goal","+1"],["Reach round of 32","+3"],["Reach round of 16","+4"],["Reach quarter-final","+5"],["Reach semi-final","+6"],["Reach final","+8"],["Win the World Cup","+10"]];
  return `<main><section class="hero"><p class="eyebrow">The clever bit</p><h1>More ways<br>to score.</h1><p class="lede">The sweepstake winner is the player whose whole squad earns the most points, not simply whoever draws the champion.</p></section>
    <div class="grid rules-grid"><article class="card rule-card"><h2>Points system</h2>${scoring.map(([a,b])=>`<div class="point-row"><span>${a}</span><strong>${b}</strong></div>`).join("")}</article>
    <article class="card rule-card"><h2>Why it stays close</h2><p class="prose">Each player owns 12 teams: three from every pot and exactly one in every group. Each also draws one star striker. Their goals are worth one point each, capped at six, so the Golden Boot race adds spice without taking over.</p>
    <div class="callout"><strong>A champion is valuable, but not decisive.</strong><br>The title-winning team can earn at most 36 progression points. Results from your other 11 teams still make up most of your total.</div>
    <div class="callout"><strong>Tie-breaker</strong><br>Most match wins, then most goals, then the best-performing Pot 4 team.</div></article></div>
  </main>`;
}

function settingsView() {
  return `<main><section class="hero"><p class="eyebrow">Make it yours</p><h1>Settings.</h1></section>
    <article class="card settings-card"><h2>Family names</h2><div class="name-grid">${state.members.map((m,i)=>`<div class="field"><label>PLAYER ${i+1}</label><div class="member-setting">${avatarMarkup(m,"setting-avatar")}<input data-setting-member="${i}" value="${escapeHtml(m.name)}" maxlength="18"></div></div>`).join("")}</div><button class="secondary" id="save-names">Save names</button></article>
    <article class="card settings-card"><h2>Share this cup</h2><p class="prose">Send one link after the draw. It gives every family member the same names, teams, and Golden Boot picks on their Apple device.</p>
      <div class="button-row"><button class="primary" id="share-cup">Share family link</button></div><div class="status" id="share-status">Results and API tokens are never included in the link.</div>
    </article>
    <article class="card settings-card"><h2>Automatic results</h2><p class="prose">Results are shared securely through the Pandya-Smith score service. No API token or setup is needed on this device.</p>
      <div class="button-row"><button class="primary" id="sync-results">Check for results now</button></div><div class="status" id="sync-status">${state.lastSync ? `Last checked ${new Date(state.lastSync).toLocaleString()}` : "Automatic results are ready."}</div>
    </article>
    <article class="card settings-card"><h2>Install on Apple devices</h2><p class="prose">In Safari, tap Share, then <strong>Add to Home Screen</strong>. It opens full-screen like a regular app on iPhone and iPad. On Mac, choose File, then Add to Dock.</p></article>
    <article class="card settings-card"><h2>Replay the draw</h2><p class="prose">Run a fresh team and Golden Boot draw with the same family names. Existing results will be cleared.</p><button class="secondary" id="replay-draw">Start a new draw</button></article>
    <article class="card settings-card"><h2>Start over</h2><p class="prose">This clears names, assignments, and results from this device.</p><button class="danger" id="reset-app">Reset sweepstake</button></article>
    <p class="release-mark">Pandya-Smith Super Sweepstake ${RELEASE_VERSION}</p>
  </main>`;
}

function scoreModal(match) {
  const result = state.results[match.id] || {home:"",away:""};
  return `<div class="modal-backdrop" id="modal-backdrop"><section class="modal">
    <p class="eyebrow">Group ${match.group} · Matchday ${match.round}</p><h2>Add result</h2>
    <div class="score-editor"><span>${match.home.flag}<br>${match.home.name}</span><input id="home-score" type="number" inputmode="numeric" min="0" max="20" value="${result.home}"><b>–</b><input id="away-score" type="number" inputmode="numeric" min="0" max="20" value="${result.away}"><span>${match.away.flag}<br>${match.away.name}</span></div>
    <div class="button-row"><button class="primary" id="save-score">Save result</button><button class="secondary" id="close-modal">Cancel</button>${result.home!==""?`<button class="danger" id="clear-score">Clear</button>`:""}</div>
  </section></div>`;
}

function teamModal(team) {
  const progress = state.advancements[team.id] || {};
  const stages = [["r32","Round of 32"],["r16","Round of 16"],["qf","Quarter-final"],["sf","Semi-final"],["final","Final"],["winner","World Cup winner"]];
  return `<div class="modal-backdrop" id="modal-backdrop"><section class="modal">
    <p class="eyebrow">${team.flag} ${team.name}</p><h2>Progress & bonuses</h2>
    <p class="prose">Live sync updates these automatically. Use these controls as a manual backup.</p>
    <div class="stage-list">${stages.map(([id,label]) => `<label class="stage-toggle"><span>${label}</span><input type="checkbox" data-stage="${id}" ${progress[id]?"checked":""}></label>`).join("")}</div>
    <div class="button-row"><button class="primary" id="save-progress">Save progress</button><button class="secondary" id="close-modal">Cancel</button></div>
  </section></div>`;
}

function strikerModal(striker) {
  const goals=Number(state.goldenGoals[striker.id]||0);
  const member=state.members[state.goldenAssignments[striker.id]];
  return `<div class="modal-backdrop" id="modal-backdrop"><section class="modal">
    <p class="eyebrow">Golden Boot race</p><h2>${striker.flag} ${striker.name}</h2>
    <p class="prose">Drawn by <strong>${escapeHtml(member.name)}</strong>. Each tournament goal adds one point, up to a maximum of ${GOLDEN_GOAL_CAP}.</p>
    <div class="goal-editor"><button data-goal-step="-1">−</button><strong id="goal-value">${goals}</strong><button data-goal-step="1">+</button></div>
    <div class="button-row"><button class="primary" id="save-goals">Save goals</button><button class="secondary" id="close-modal">Cancel</button></div>
  </section></div>`;
}

function render() {
  let content = currentView==="setup" ? setupView() : currentView==="draw" ? drawView() :
    currentView==="home" ? homeView() : currentView==="forecast" ? forecastView() : currentView==="recap" ? recapView() : currentView==="teams" ? teamsView() :
    currentView==="matches" ? matchesView() : currentView==="rules" ? rulesView() : settingsView();
  document.getElementById("app").innerHTML = `<div class="shell">${topbar()}${content}${nav()}${editingMatch ? scoreModal(editingMatch) : editingTeam ? teamModal(editingTeam) : editingStriker ? strikerModal(editingStriker) : ""}</div>`;
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach(el => el.addEventListener("click", () => { currentView=el.dataset.view; editingMatch=null; editingTeam=null; editingStriker=null; render(); scrollTo(0,0); }));
  document.querySelectorAll("[data-filter]").forEach(el => el.addEventListener("click", () => { teamFilter=el.dataset.filter; render(); }));
  document.querySelectorAll("[data-match-mode]").forEach(el => el.addEventListener("click", () => { matchMode=el.dataset.matchMode; render(); scrollTo(0,0); }));
  document.querySelectorAll("[data-recap-date]").forEach(el => el.addEventListener("click", () => { recapDate=el.dataset.recapDate; render(); scrollTo(0,0); }));
  document.querySelectorAll("[data-match]").forEach(el => el.addEventListener("click", () => { editingMatch=fixtures().find(m=>m.id===el.dataset.match); render(); }));
  document.querySelectorAll("[data-team]").forEach(el => el.addEventListener("click", () => { editingTeam=TEAMS.find(t=>t.id===el.dataset.team); render(); }));
  document.querySelectorAll("[data-striker]").forEach(el => el.addEventListener("click", () => { editingStriker=STRIKERS.find(s=>s.id===el.dataset.striker); render(); }));
  document.querySelector("#continue-draw")?.addEventListener("click", () => {
    const inputs=[...document.querySelectorAll("[data-member]")];
    if (inputs.some(input=>!input.value.trim())) {
      inputs.find(input=>!input.value.trim())?.focus();
      return;
    }
    inputs.forEach(input => state.members[Number(input.dataset.member)].name = input.value.trim());
    saveState(); currentView="draw"; render(); scrollTo(0,0);
  });
  document.querySelector("#run-draw")?.addEventListener("click", () => {
    prepareBalancedDraw(); render();
  });
  document.querySelector("#reveal-next")?.addEventListener("click", revealNext);
  document.querySelector("#auto-draw")?.addEventListener("click", () => {
    revealNext();
    drawTimer=setInterval(revealNext,900);
  });
  document.querySelector("#skip-draw")?.addEventListener("click", () => { state.drawIndex=state.ceremonyOrder.length; saveState(); render(); });
  document.querySelector("#finish-draw")?.addEventListener("click", finishDraw);
  document.querySelector("#close-modal")?.addEventListener("click", () => { editingMatch=null; editingTeam=null; editingStriker=null; render(); });
  document.querySelector("#modal-backdrop")?.addEventListener("click", e => { if(e.target.id==="modal-backdrop"){editingMatch=null;editingTeam=null;editingStriker=null;render();} });
  document.querySelector("#save-score")?.addEventListener("click", saveScore);
  document.querySelector("#clear-score")?.addEventListener("click", () => { delete state.results[editingMatch.id]; saveState(); editingMatch=null; render(); });
  document.querySelector("#save-progress")?.addEventListener("click", () => {
    const progress={};
    document.querySelectorAll("[data-stage]").forEach(input => progress[input.dataset.stage]=input.checked);
    state.advancements[editingTeam.id]=progress; saveState(); editingTeam=null; render();
  });
  document.querySelectorAll("[data-goal-step]").forEach(button => button.addEventListener("click", () => {
    const value=document.querySelector("#goal-value");
    value.textContent=String(Math.max(0,Math.min(20,Number(value.textContent)+Number(button.dataset.goalStep))));
  }));
  document.querySelector("#save-goals")?.addEventListener("click", () => {
    state.goldenGoals[editingStriker.id]=Number(document.querySelector("#goal-value").textContent);
    saveState(); editingStriker=null; render();
  });
  document.querySelector("#save-names")?.addEventListener("click", () => {
    document.querySelectorAll("[data-setting-member]").forEach(input => state.members[Number(input.dataset.settingMember)].name = input.value.trim() || MEMBERS[Number(input.dataset.settingMember)]);
    saveState(); render();
  });
  document.querySelector("#recap-date")?.addEventListener("change", event => { recapDate=event.target.value; render(); });
  document.querySelector("#previous-day")?.addEventListener("click", () => { recapDate=shiftDate(recapDate,-1); render(); });
  document.querySelector("#next-day")?.addEventListener("click", () => { recapDate=shiftDate(recapDate,1); render(); });
  document.querySelector("#sync-results")?.addEventListener("click", syncResults);
  document.querySelector("#share-cup")?.addEventListener("click", shareCup);
  document.querySelector("#replay-draw")?.addEventListener("click", () => {
    if (!confirm("Start a fresh draw and clear current results?")) return;
    state.assignments={}; state.goldenAssignments={}; state.goldenGoals={}; state.results={}; state.knockoutFixtures={}; state.knockoutResults={}; state.advancements={};
    state.drawn=false; state.drawStarted=false; state.ceremonyOrder=[]; state.drawIndex=0; saveState(); currentView="draw"; render(); scrollTo(0,0);
  });
  document.querySelector("#reset-app")?.addEventListener("click", () => {
    if (confirm("Reset the whole sweepstake on this device?")) { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(`${STORAGE_KEY}-share-id`); location.reload(); }
  });
}

function saveScore() {
  const home = document.querySelector("#home-score").value;
  const away = document.querySelector("#away-score").value;
  if (home==="" || away==="") return;
  state.results[editingMatch.id] = {home:Number(home),away:Number(away),source:"manual"};
  saveState(); editingMatch=null; render();
}

async function syncResults() {
  const status=document.querySelector("#sync-status");
  await fetchResults(message=>status.textContent=message);
}

async function fetchResults(report=()=>{}) {
  report("Checking the match feed…");
  try {
    const apiBase="/.netlify/functions/football-data";
    const [matchResponse,scorerResponse]=await Promise.all([
      fetch(`${apiBase}?feed=matches`),
      fetch(`${apiBase}?feed=scorers`)
    ]);
    if(!matchResponse.ok) throw new Error(`Match feed returned ${matchResponse.status}`);
    const data=await matchResponse.json();
    let count=0;
    let groupCount=0;
    const liveAdvancements={};
    const liveKnockoutFixtures={};
    const liveKnockoutResults={};
    (data.matches||[]).forEach(remote => {
      const home=matchTeam(remote.homeTeam?.name), away=matchTeam(remote.awayTeam?.name);
      if (!home || !away) return;
      markStage(home, remote.stage, liveAdvancements);
      markStage(away, remote.stage, liveAdvancements);
      const isGroup=remote.stage==="GROUP_STAGE";
      const local=isGroup ? fixtures().find(m=>m.home.id===home.id && m.away.id===away.id) || fixtures().find(m=>m.home.id===away.id && m.away.id===home.id) : undefined;
      const resultDate=localISODate(remote.utcDate||local?.date);
      const recapDate=paperWindowDate(remote.utcDate)||resultDate;
      const h=remote.score?.fullTime?.home, a=remote.score?.fullTime?.away;
      if (!isGroup) {
        liveKnockoutFixtures[String(remote.id)]={
          id:String(remote.id),home:home.id,away:away.id,homeScore:h,awayScore:a,
          penaltyHome:remote.score?.penalties?.home,penaltyAway:remote.score?.penalties?.away,
          winner:remote.score?.winner,status:remote.status,stage:remote.stage,
          date:resultDate,recapDate,utcDate:remote.utcDate
        };
      }
      if (remote.status !== "FINISHED" || h==null || a==null) return;
      if (local) {
        const reversed=local.home.id!==home.id;
        state.results[local.id]={home:reversed?a:h,away:reversed?h:a,date:resultDate,recapDate,utcDate:remote.utcDate,source:"live"};
        delete state.knockoutResults[String(remote.id)];
        groupCount++;
      } else if (!isGroup) {
        liveKnockoutResults[String(remote.id)]={...liveKnockoutFixtures[String(remote.id)]};
        const winnerId=knockoutWinnerId(liveKnockoutResults[String(remote.id)]);
        const winner=TEAMS.find(team=>team.id===winnerId);
        if (winner) markWinnerProgression(winner,remote.stage,liveAdvancements);
      }
      count++;
    });
    state.advancements=liveAdvancements;
    state.knockoutFixtures=liveKnockoutFixtures;
    state.knockoutResults=liveKnockoutResults;
    if (scorerResponse.ok) {
      const scorerData=await scorerResponse.json();
      STRIKERS.forEach(striker => {
        const record=(scorerData.scorers||[]).find(item=>samePlayer(item.player?.name,striker.name));
        if (record) state.goldenGoals[striker.id]=Number(record.goals||0);
      });
    }
    state.lastSync=new Date().toISOString(); saveState();
    report(`Up to date. ${groupCount}/72 group results verified · ${Object.keys(liveKnockoutFixtures).length} knockout fixtures ready.`);
    if (currentView !== "settings") render();
  } catch(error) {
    report(`Could not update: ${error.message}. Manual scoring still works.`);
  }
}

function samePlayer(remote="",local="") {
  const simplify=value=>String(value ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]/g,"");
  const a=simplify(remote), b=simplify(local);
  if (!a || !b) return false;
  if (a===b) return true;
  return (b==="viniciusjunior" && (a==="viniciusjunior" || a==="viniciusjosepaixaodeoliveirajunior"))
    || (b==="kylianmbappe" && a.startsWith("kylianmbappe"));
}

async function shareCup() {
  const status=document.querySelector("#share-status");
  const url=cupShareURL();
  try {
    if (navigator.share) {
      await navigator.share({title:"Pandya-Smith Family World Cup Super Sweepstake",text:"Join the Pandya-Smith Family World Cup Super Sweepstake",url});
      status.textContent="Family link shared.";
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      status.textContent="Family link copied.";
    } else {
      prompt("Copy this family link",url);
    }
  } catch(error) {
    if (error.name !== "AbortError") prompt("Copy this family link",url);
  }
}

function shiftDate(value,days) {
  const date=new Date(`${value}T12:00:00`);
  date.setDate(date.getDate()+days);
  return date.toISOString().slice(0,10);
}

function markStage(team, remoteStage, advancements=state.advancements) {
  const stageMap={LAST_32:"r32",ROUND_OF_32:"r32",LAST_16:"r16",ROUND_OF_16:"r16",QUARTER_FINALS:"qf",SEMI_FINALS:"sf",THIRD_PLACE:"sf",FINAL:"final"};
  const stage=stageMap[remoteStage];
  if (stage) advancements[team.id]={...advancements[team.id],[stage]:true};
}

function markWinnerProgression(team,remoteStage,advancements=state.advancements) {
  const nextStage={LAST_32:"r16",ROUND_OF_32:"r16",LAST_16:"qf",ROUND_OF_16:"qf",QUARTER_FINALS:"sf",SEMI_FINALS:"final",FINAL:"winner"}[remoteStage];
  if (nextStage) advancements[team.id]={...advancements[team.id],[nextStage]:true};
}

function matchTeam(remoteName="") {
  if (!remoteName) return undefined;
  const aliases={"USA":"United States","Korea Republic":"South Korea","Côte d’Ivoire":"Ivory Coast","Congo DR":"DR Congo","Turkey":"Türkiye","Türkiye":"Türkiye","Bosnia-Herzegovina":"Bosnia & Herzegovina","Cape Verde Islands":"Cape Verde"};
  const target=aliases[remoteName]||remoteName;
  return TEAMS.find(t=>slug(t.name)===slug(target));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));
}

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
render();
if (state.drawn) {
  setTimeout(()=>fetchResults(),1200);
  setInterval(()=>fetchResults(),5*60*1000);
}
