const KEY='bytewise-progress';
const defaults={completed:0,answered:0,correct:0,best:0,recent:[]};
export function getProgress(){try{return {...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return {...defaults}}}
export function saveResult(result){try{const p=getProgress();p.completed++;p.answered+=result.total;p.correct+=result.correct;p.best=Math.max(p.best,result.accuracy);p.recent=[{date:new Date().toLocaleDateString(undefined,{month:'short',day:'numeric'}),category:result.category,score:result.accuracy,total:result.total},...p.recent].slice(0,5);localStorage.setItem(KEY,JSON.stringify(p));return true}catch{return false}}
export function getActiveQuiz(){try{return JSON.parse(sessionStorage.getItem('bytewise-active')||'null')}catch{return null}}
export function setActiveQuiz(value){try{sessionStorage.setItem('bytewise-active',JSON.stringify(value))}catch{}}
export function clearActiveQuiz(){try{sessionStorage.removeItem('bytewise-active')}catch{}}
