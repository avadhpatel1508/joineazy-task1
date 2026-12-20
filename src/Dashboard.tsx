import {useState,useEffect} from 'react'
import {GraduationCap,BookOpen,CalendarDays,Moon,Sun,ChevronDown,Search,ArrowUpDown,Plus,Check,CodeXml,PenTool,Database,Network,Monitor,Globe,FileText,Pencil,Trash2,Users,ArrowUpRight,CircleCheck,FolderOpen} from 'lucide-react'
import {visible,day,professors,update,type State,type Task} from './model'
import {Modal,Accounts,Editor,Roster,Avatar} from './Dialogs'
import {Landscape} from './Landscape'
type Panel='Switch account'|'New assignment'|'Edit assignment'|'Delete assignment?'|'Confirm submission'|'Student progress'
const date=(s:string)=>new Date(s+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
function Meter({count,total}:{count:number,total:number}){
 const percent=total?Math.round(count/total*100):0
 return <div className="meter"><div className="flex justify-between gap-4 mb-2"><span>{count} of {total} submitted</span><strong>{percent}%</strong></div><progress aria-label="Completion" value={percent} max={100}/></div>
}
export function Dashboard({state,persist,error}:{state:State,persist:(s:State)=>boolean,error:string}){
 const {user,tasks,dark}=state
 const admin=professors.includes(user)
 const [view,show]=useState(0)
 const [filters,setFilters]=useState([0,1].map(()=>({q:'',tab:'All',sort:'Due date'})))
 const {q,tab,sort}=filters[view]
 const filter=(change:Partial<typeof filters[number]>)=>setFilters(filters.map((v,i)=>i===view?{...v,...change}:v))
 const [panel,open]=useState<Panel>()
 const [selected,select]=useState<Task>()
 const [today,tick]=useState(day())
 const [notice,notify]=useState('')
 useEffect(()=>{const id=setInterval(()=>tick(day()),30000);return()=>clearInterval(id)},[])
 useEffect(()=>{if(notice){const id=setTimeout(()=>notify(''),3000);return()=>clearTimeout(id)}},[notice])
 const mine=visible(tasks,user)
 const done=(t:Task)=>admin?t.submitted.length===t.assigned.length:t.submitted.includes(user)
 const status=(t:Task)=>done(t)?admin?'Complete':'Submitted':t.due<today?'Overdue':'Pending'
 const tabs=['All','Pending',admin?'Complete':'Submitted','Overdue']
 const matching=mine.filter(t=>(t.title+' '+t.description).toLowerCase().includes(q.trim().toLowerCase()))
 const list=matching.filter(t=>tab==='All'||status(t)===tab).sort((a,b)=>{
 if(view===0&&sort==='Title')return a.title.localeCompare(b.title)
 if(view===0&&sort==='Latest first')return b.due.localeCompare(a.due)
 return (view===0?Number(done(a))-Number(done(b)):0)||a.due.localeCompare(b.due)
 })
 function close(){open(undefined);select(undefined)}
 function launch(p:Panel,t?:Task){select(t);open(p)}
 function commit(task:Task,action:'submit'|'delete'|'save'){
 const current=tasks.find(t=>t.id===task.id)
 if(selected&&JSON.stringify(selected)!==JSON.stringify(current)){notify('Assignment changed in another tab. Please reopen it.');close();return}
 if(persist(update(state,task,action))){
 if(action==='save')filter({tab:'All',q:''})
 notify(action==='submit'?'Submission confirmed':action==='delete'?'Assignment deleted':'Assignment saved')
 close()
 }
 }
 return <>
 <header><div className="wrap flex items-center">
 <div className="brand"><GraduationCap size={34} strokeWidth={2.4}/>Joineazy</div>
 <nav>{['Assignments','Schedule'].map((s,i)=><button key={s} aria-pressed={view===i} onClick={()=>show(i)}>{i?<CalendarDays/>:<BookOpen/>}{s}</button>)}</nav>
 <button aria-label={dark?'Light mode':'Dark mode'} className="theme ml-auto" onClick={()=>persist({...state,dark:!dark})}>{dark?<Sun/>:<Moon/>}</button>
 <button className="profile" aria-label={'Switch account, '+user} onClick={()=>launch('Switch account')}><Avatar name={user}/><span className="text-left">{user}<small>{admin?'Professor':'Student'}</small></span><ChevronDown/></button>
 </div></header>
 <main className="wrap pb-14">
 <section className="hero"><Landscape/><div className="relative">
 <h1 className="ts-title">Welcome back, {user.split(' ')[0]}!</h1>
 {admin?<p className="mt-3">{mine.length} assignments · {mine.reduce((n,t)=>n+t.submitted.length,0)} submissions</p>:<Meter count={mine.filter(done).length} total={mine.length}/>}
 </div></section>
 {error&&!panel&&<p role="alert">{error}</p>}
 <div className="tools"><h2>{view?'Schedule':admin?'Assignments':'My assignments'}</h2>
 <label className="search"><Search/><input type="search" aria-label="Search assignments" placeholder="Search assignments" value={q} onChange={e=>filter({q:e.target.value})}/></label>
 {!view&&<label className="sort"><ArrowUpDown/><select aria-label="Sort assignments" value={sort} onChange={e=>filter({sort:e.target.value})}>{['Due date','Latest first','Title'].map(s=><option key={s}>{s}</option>)}</select><ChevronDown/></label>}
 {admin&&<button className="primary create" onClick={()=>launch('New assignment')}><Plus/>New assignment</button>}</div>
 <div className="tabs">{tabs.map(s=><button key={s} aria-pressed={tab===s} onClick={()=>filter({tab:s})}>{s}<span>{matching.filter(t=>s==='All'||status(t)===s).length}</span></button>)}</div>
 {!list.length&&<section className="empty"><FolderOpen size={34}/><h3>{mine.length?'No matching assignments':'No assignments yet'}</h3>{mine.length?<button onClick={()=>filter({q:'',tab:'All'})}>Clear filters</button>:admin?'Create your first assignment above.':'New work will appear here.'}</section>}
 {list.map((t,i)=>{
 const Icon=[CodeXml,PenTool,Database,Network,Monitor,Globe][Number(t.id)]??FileText
 return <div key={t.id}>
 {view===1&&list[i-1]?.due!==t.due&&<h3 className="mt-6">{date(t.due)}</h3>}
 <article>
 {!view&&<span className={'subject color'+t.id}><Icon size={26}/></span>}
 <div className="min-w-0 flex-1">
 <div className="flex items-center flex-wrap gap-2.5"><h3>{t.title}</h3><span className={'status '+status(t)}>{done(t)?<CircleCheck size={14}/>:<i/>}{status(t)}</span></div>
 {!view&&<p className="muted whitespace-pre-wrap">{t.description}</p>}
 <div className="meta"><span className={status(t)==='Overdue'?'late':''}><CalendarDays/>Due {date(t.due)}</span>
 <a href={t.url} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 22" aria-hidden="true"><path fill="#16a765" d="M8 1h8L5 21 1 14Z"/><path fill="#ffbb00" d="M8 1h8l7 13h-8Z"/><path fill="#4285f4" d="M9 14h14l-4 7H5Z"/></svg>Open Drive<ArrowUpRight/></a></div></div>
 {admin?<div className="manage"><Meter count={t.submitted.length} total={t.assigned.length}/><div className="flex gap-4"><button onClick={()=>launch('Student progress',t)}><Users/>View students</button><button aria-label={'Edit '+t.title} onClick={()=>launch('Edit assignment',t)}><Pencil/></button><button aria-label={'Delete '+t.title} onClick={()=>launch('Delete assignment?',t)}><Trash2/></button></div></div>:!done(t)&&<button className="primary submit" onClick={()=>launch('Confirm submission',t)}><Check/>Yes, I have submitted</button>}
 </article></div>})}
 </main>
 {notice&&<div className="toast" role="status">{notice}</div>}
 {panel&&<Modal title={panel} close={close}>
 {error&&<p role="alert">{error}</p>}
 {panel==='Switch account'?<Accounts user={user} choose={s=>{if(persist({...state,user:s}))close()}}/>:panel==='New assignment'||panel==='Edit assignment'?<Editor owner={user} task={selected} close={close} save={t=>commit(t,'save')}/>:selected&&(
 panel==='Student progress'?<Roster task={selected}/>:<>
 <h3>{selected.title}</h3><p className="muted my-4">{admin?'This will remove the assignment and all confirmations for every assigned student.':'Have you uploaded your work to Google Drive? This only marks the assignment as submitted. You can’t undo this step.'}</p>
 <footer><button onClick={close}>Cancel</button><button className={admin?'primary danger':'primary'} onClick={()=>commit(selected,admin?'delete':'submit')}>{admin?'Delete assignment':'Confirm submission'}</button></footer></>)}
 </Modal>}
 </>
}
