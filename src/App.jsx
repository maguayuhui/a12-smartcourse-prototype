import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Wand2,
  MessageSquare,
  RefreshCcw,
  Library,
  LineChart,
  Settings,
  GraduationCap,
  Search,
  ArrowRight,
  Upload,
  Brain,
  ClipboardList,
  Rocket,
  FileText,
  Mic,
  Sparkles,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Bot,
  PlayCircle,
  Users,
  Download,
  Eye,
  Bookmark,
  BarChart3,
  Layers3,
  Headphones,
  PanelLeft,
  ChevronRight
} from 'lucide-react'

const navItems = [
  { key: 'dashboard', label: '平台总览', icon: LayoutDashboard },
  { key: 'generate', label: '智课生成', icon: Wand2 },
  { key: 'lesson', label: '实时问答', icon: MessageSquare },
  { key: 'resume', label: '进度续接', icon: RefreshCcw },
  { key: 'resource', label: '资源中心', icon: Library },
  { key: 'analytics', label: '教学分析', icon: LineChart },
  { key: 'settings', label: '集成配置', icon: Settings }
]

const uploadFiles = [
  { name: '数据结构-第3章-PPT.pptx', type: 'PPT', status: '已解析', score: 93 },
  { name: '算法设计-课堂资料.pdf', type: 'PDF', status: '知识抽取完成', score: 89 },
  { name: '参考实验讲义.docx', type: 'DOCX', status: '风格学习完成', score: 86 },
  { name: '老师讲课片段.mp4', type: '视频', status: '关键片段提炼完成', score: 91 }
]

const lessonNodes = [
  { time: '00:00', title: '课程开场', detail: '说明本节课目标与先修知识', state: 'done' },
  { time: '01:30', title: '知识点一：栈与队列', detail: '结合课件进行动画式引导', state: 'done' },
  { time: '04:40', title: '知识点二：应用场景', detail: '举例浏览器回退、表达式求值', state: 'current' },
  { time: '08:00', title: '互动问答', detail: '学生可语音或文本打断发问', state: 'todo' },
  { time: '10:20', title: '课堂总结', detail: '回顾易错点并布置练习', state: 'todo' }
]

const qaMessages = [
  {
    role: 'student',
    content: '为什么后进先出的结构更适合函数调用栈？',
    meta: '语音转写 · 当前节点：知识点二'
  },
  {
    role: 'assistant',
    content:
      '因为函数调用天然符合“最后进入的函数先返回”的执行规律。系统会先保存最近一次调用现场，所以使用栈结构最贴合程序运行机制。我已经结合当前课件补充了调用链示意图。',
    meta: '已关联：当前课件 + 本地知识库 + 教师参考讲义'
  },
  {
    role: 'student',
    content: '那递归为什么更依赖栈，不适合队列？',
    meta: '追问 · 多轮问答'
  },
  {
    role: 'assistant',
    content:
      '递归每深入一层，都要先保留上一层的返回位置与局部变量，因此新的状态必须压在最上面等待回退。队列先进先出，无法优先恢复最近一层的执行现场，所以不适合承载递归。',
    meta: '理解程度：中等 · 建议补充一个递归展开动画'
  }
]

const reportCards = [
  { title: '课件解析成功率', value: '96.4%', desc: 'PPT / PDF / DOCX 多格式识别', icon: FileText },
  { title: '实时问答响应', value: '2.8s', desc: '支持文本与语音打断提问', icon: Mic },
  { title: '知识点识别准确率', value: '88.7%', desc: '保留人工校正入口', icon: Brain },
  { title: '进度续接成功率', value: '91.2%', desc: '问答后可定位原始讲授节点', icon: RefreshCcw }
]

const knowledgePoints = [
  {
    name: '栈的定义与特征',
    level: '核心',
    coverage: 92,
    refs: ['PPT 第5页', '课件样本库', '教师讲义']
  },
  {
    name: '队列与栈的区别',
    level: '重点',
    coverage: 88,
    refs: ['PDF 第2节', '历史问答记录']
  },
  {
    name: '递归调用与栈帧',
    level: '难点',
    coverage: 81,
    refs: ['视频片段 03:21', '知识库案例库']
  },
  {
    name: '生活化案例映射',
    level: '拓展',
    coverage: 76,
    refs: ['教师自定义补充']
  }
]

const students = [
  { name: '张同学', progress: 78, mastery: '较好', question: '递归理解仍有波动' },
  { name: '李同学', progress: 64, mastery: '一般', question: '队列应用场景不清晰' },
  { name: '王同学', progress: 92, mastery: '优秀', question: '希望增加动画案例' },
  { name: '赵同学', progress: 53, mastery: '待提升', question: '基础概念掌握薄弱' }
]

function Card({ children, className = '' }) {
  return <div className={`card ${className}`}>{children}</div>
}

function Badge({ children, dark = false, danger = false }) {
  return <span className={`badge ${dark ? 'badge-dark' : ''} ${danger ? 'badge-danger' : ''}`}>{children}</span>
}

function StatCard({ item }) {
  const Icon = item.icon
  return (
    <Card>
      <div className="stat">
        <div>
          <div className="muted small">{item.title}</div>
          <div className="stat-value">{item.value}</div>
          <div className="muted small top-gap">{item.desc}</div>
        </div>
        <div className="icon-box soft">
          <Icon size={20} />
        </div>
      </div>
    </Card>
  )
}

function SectionTitle({ title, desc, action }) {
  return (
    <div className="section-title">
      <div>
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  )
}

function Button({ children, ghost = false, light = false, full = false, onClick }) {
  return (
    <button className={`btn ${ghost ? 'btn-ghost' : ''} ${light ? 'btn-light' : ''} ${full ? 'btn-full' : ''}`} onClick={onClick}>
      {children}
    </button>
  )
}

function ProgressBar({ value }) {
  return (
    <div className="progress">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  )
}

function SideNav({ page, setPage, mobileOpen, setMobileOpen }) {
  return (
    <aside className={`side-nav ${mobileOpen ? 'show' : ''}`}>
      <Card className="side-card">
        <div className="brand-box">
          <div className="icon-box dark"><GraduationCap size={20} /></div>
          <div>
            <div className="brand-sub">A12 赛题原型</div>
            <div className="brand-title">泛雅 AI 互动智课平台</div>
          </div>
        </div>
        <div className="nav-list">
          {navItems.map(item => {
            const Icon = item.icon
            const active = page === item.key
            return (
              <button
                key={item.key}
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => {
                  setPage(item.key)
                  setMobileOpen(false)
                }}
              >
                <span className="nav-main">
                  <Icon size={16} />
                  <span>{item.label}</span>
                </span>
                <ChevronRight size={16} />
              </button>
            )
          })}
        </div>
      </Card>
    </aside>
  )
}

function DashboardPage({ setPage }) {
  return (
    <div className="page-stack">
      <div className="grid-two hero-grid">
        <Card className="hero-card dark-gradient">
          <Badge dark>超星泛雅 · AI互动智课</Badge>
          <h1 className="hero-title">把静态课件升级成可讲授、可提问、可续接的智能课程</h1>
          <p className="hero-desc">
            围绕 A12 赛题要求，本平台打通课件解析、结构化脚本生成、实时问答、进度续接、教师编辑与学习分析全链路，面向泛雅 Web 与移动端轻量化集成。
          </p>
          <div className="btn-row">
            <Button light onClick={() => setPage('generate')}>
              立即生成智课 <ArrowRight size={16} />
            </Button>
            <Button ghost onClick={() => setPage('lesson')}>体验实时问答</Button>
          </div>
          <div className="mini-grid three">
            <div className="glass-block">
              <div className="muted light small">课件格式</div>
              <div>PPT / PDF / DOCX / 视频</div>
            </div>
            <div className="glass-block">
              <div className="muted light small">交互方式</div>
              <div>文字 / 语音 / 多轮问答</div>
            </div>
            <div className="glass-block">
              <div className="muted light small">导出能力</div>
              <div>PPTX / DOCX / HTML5</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3><Sparkles size={18} /> 平台核心能力</h3>
            <p>对应赛题三大核心模块与落地能力</p>
          </div>
          <div className="feature-list">
            {[
              { icon: Upload, title: '智课生成', desc: '自动解析课件，抽取知识点，生成结构化讲授脚本。' },
              { icon: MessageSquare, title: '实时问答', desc: '支持文字与语音打断提问，结合上下文与知识库精准回答。' },
              { icon: RefreshCcw, title: '进度续接', desc: '问答后回到原知识节点，按学生理解情况自动调节节奏。' },
              { icon: Download, title: '成果导出', desc: '可导出PPT课件、教案文档与互动页面成果。' }
            ].map(x => {
              const Icon = x.icon
              return (
                <div className="feature-item" key={x.title}>
                  <div className="icon-box soft"><Icon size={18} /></div>
                  <div>
                    <div className="feature-title">{x.title}</div>
                    <div className="muted small top-gap">{x.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      <div className="mini-grid four">
        {reportCards.map(item => <StatCard key={item.title} item={item} />)}
      </div>

      <div className="grid-two secondary-grid">
        <Card>
          <div className="card-header">
            <h3>教师工作台</h3>
            <p>从上传资料到生成智课的闭环流程</p>
          </div>
          <div className="mini-grid four">
            {[
              { t: '上传资料', d: '支持 PPT、PDF、讲义、视频等参考资料', i: Upload },
              { t: '知识抽取', d: '识别标题、公式、图表、案例和知识点层级', i: Brain },
              { t: '脚本生成', d: '形成开场白、讲解词、过渡语与互动问题', i: ClipboardList },
              { t: '发布智课', d: '嵌入泛雅页面并开启实时问答和学习跟踪', i: Rocket }
            ].map((x, idx) => {
              const Icon = x.i
              return (
                <div className="step-card" key={x.t}>
                  <div className="icon-box soft"><Icon size={18} /></div>
                  <div className="muted small top-gap">步骤 {idx + 1}</div>
                  <div className="step-title">{x.t}</div>
                  <div className="muted small top-gap">{x.d}</div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3>学生端学习状态</h3>
            <p>平台自动汇总学习轨迹与理解断点</p>
          </div>
          <div className="stack-list">
            {students.map(s => (
              <div className="student-card" key={s.name}>
                <div className="student-head">
                  <div className="avatar">{s.name.slice(0, 1)}</div>
                  <div>
                    <div className="feature-title">{s.name}</div>
                    <div className="muted small">掌握情况：{s.mastery}</div>
                  </div>
                  <Badge>{s.progress}%</Badge>
                </div>
                <div className="top-gap"><ProgressBar value={s.progress} /></div>
                <div className="muted small top-gap">当前问题：{s.question}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

function GeneratePage() {
  const [topic, setTopic] = useState('数据结构——栈与队列')
  const [goal, setGoal] = useState('面向大一学生，讲清栈与队列定义、差异、应用场景，并加入递归调用动画示例')

  return (
    <div className="page-stack">
      <SectionTitle
        title="智课生成中心"
        desc="解析教师资料，自动生成知识点、讲稿、教案与互动设计"
        action={<Button>一键生成智课</Button>}
      />

      <div className="grid-two equal-grid">
        <Card>
          <div className="card-header">
            <h3><Upload size={18} /> 资料上传与解析</h3>
            <p>支持多模态教学资料接入，并建立与教师意图的对应关系</p>
          </div>

          <div className="upload-area">
            <Upload size={32} />
            <div className="upload-title">拖拽上传课程资料</div>
            <div className="muted small">支持 PPT / PDF / DOCX / 图片 / 视频</div>
            <div className="btn-row center top-gap">
              <Button>上传文件</Button>
              <Button ghost>导入泛雅资源</Button>
            </div>
          </div>

          <div className="stack-list">
            {uploadFiles.map(f => (
              <div className="file-row" key={f.name}>
                <div className="file-left">
                  <div className="file-type">{f.type}</div>
                  <div>
                    <div className="feature-title">{f.name}</div>
                    <div className="muted small">{f.status}</div>
                  </div>
                </div>
                <Badge>解析质量 {f.score}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3><Brain size={18} /> 教师意图理解</h3>
            <p>通过多轮对话抽取教学目标、知识逻辑、风格偏好与课时要求</p>
          </div>

          <div className="form-block">
            <label>课程主题</label>
            <input value={topic} onChange={e => setTopic(e.target.value)} />
          </div>
          <div className="form-block">
            <label>教学目标与风格要求</label>
            <textarea value={goal} onChange={e => setGoal(e.target.value)} />
          </div>

          <div className="hint-card">
            <div className="hint-head"><Bot size={18} /> AI 追问建议</div>
            <ul>
              <li>1. 本节课计划时长是 15 分钟、30 分钟还是 45 分钟？</li>
              <li>2. 是否需要保留教师原有 PPT 的配色和排版风格？</li>
              <li>3. 是否加入课堂互动小游戏或递归过程动画？</li>
            </ul>
          </div>

          <div className="mini-grid two">
            <div className="tiny-card">
              <div className="muted small">结构化输出</div>
              <div className="feature-title top-gap">知识点 · 逻辑顺序 · 难点标记</div>
            </div>
            <div className="tiny-card">
              <div className="muted small">结果对接</div>
              <div className="feature-title top-gap">讲授脚本 · 教案 · 互动素材</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid-two secondary-grid">
        <Card>
          <div className="card-header">
            <h3><Layers3 size={18} /> 知识点抽取结果</h3>
            <p>结合课件、讲义、视频与本地知识库生成智课骨架</p>
          </div>
          <div className="stack-list">
            {knowledgePoints.map(item => (
              <div className="knowledge-card" key={item.name}>
                <div className="between">
                  <div>
                    <div className="feature-title">{item.name}</div>
                    <div className="muted small top-gap">引用来源：{item.refs.join(' · ')}</div>
                  </div>
                  <Badge danger={item.level === '难点'}>{item.level}</Badge>
                </div>
                <div className="between top-gap small muted"><span>覆盖度</span><span>{item.coverage}%</span></div>
                <div className="top-gap"><ProgressBar value={item.coverage} /></div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3><Headphones size={18} /> 讲授脚本预览</h3>
            <p>自动生成开场白、讲解段落、过渡语与互动问题</p>
          </div>
          <div className="script-box">
            <p><strong>开场白：</strong>同学们好，今天我们一起学习两种最基础也最常用的数据结构——栈与队列。学完后，你将能解释它们的差异，并用它们理解函数调用和任务排队场景。</p>
            <p><strong>过渡语：</strong>前面我们已经掌握了定义，接下来进入最容易混淆的部分：为什么一个是后进先出，一个是先进先出？</p>
            <p><strong>互动设计：</strong>请你思考：浏览器“后退”功能更像栈还是队列？点击后查看原因。</p>
          </div>
          <div className="mini-grid three">
            <Button ghost><Eye size={16} /> 预览智课</Button>
            <Button ghost><Mic size={16} /> 合成讲解音频</Button>
            <Button><Download size={16} /> 导出PPT/教案</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function LessonPage() {
  const [draft, setDraft] = useState('能不能再举一个现实生活中栈的例子？')

  return (
    <div className="page-stack">
      <SectionTitle
        title="实时问答课堂"
        desc="学生可以文字或语音打断提问，系统结合当前节点与知识库精准作答"
        action={<Badge>当前状态：讲授中</Badge>}
      />

      <div className="grid-two secondary-grid">
        <Card>
          <div className="card-header">
            <h3><PlayCircle size={18} /> 智能讲授面板</h3>
            <p>支持数字人或语音讲授，实时插入解释与补充案例</p>
          </div>
          <div className="lecture-panel">
            <div className="between">
              <div>
                <div className="muted light small">当前讲授内容</div>
                <div className="lecture-title">知识点二：应用场景分析</div>
              </div>
              <Badge dark>第 8 / 18 页</Badge>
            </div>
            <div className="lecture-grid">
              <div className="lecture-text">
                现在我们来看一个最典型的栈应用：函数调用。每当程序调用一个新函数时，它都会把当前执行现场压入栈中；当函数执行结束后，再把最近压入的现场弹出并恢复。
              </div>
              <div className="control-panel">
                <div className="muted light small">课堂控制</div>
                <div className="stack-list top-gap">
                  <Button light full>暂停讲授</Button>
                  <Button ghost full>切换数字人</Button>
                  <Button ghost full>插入互动问题</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="mini-grid four top-gap">
            {[
              ['问答命中上下文', '92%'],
              ['多轮追问稳定性', '89%'],
              ['平均响应时间', '2.8s'],
              ['本节提问次数', '14']
            ].map(([a, b]) => (
              <div className="tiny-card" key={a}>
                <div className="muted small">{a}</div>
                <div className="stat-value small-gap">{b}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3><MessageSquare size={18} /> 问答对话流</h3>
            <p>自动关联当前课件节点、历史对话与本地知识库</p>
          </div>
          <div className="chat-box">
            {qaMessages.map((m, idx) => (
              <div className={`message ${m.role === 'assistant' ? 'assistant' : 'student'}`} key={idx}>
                <div className="between">
                  <div className="feature-title">{m.role === 'assistant' ? 'AI助教' : '学生提问'}</div>
                  <div className={`small ${m.role === 'assistant' ? 'muted light' : 'muted'}`}>{m.meta}</div>
                </div>
                <div className={`small top-gap ${m.role === 'assistant' ? 'message-text-light' : 'muted'}`}>{m.content}</div>
              </div>
            ))}
          </div>
          <div className="composer">
            <textarea value={draft} onChange={e => setDraft(e.target.value)} />
            <div className="between top-gap">
              <div className="btn-row">
                <Button ghost><Mic size={16} /> 语音提问</Button>
                <Button ghost><Bookmark size={16} /> 加入常见问题</Button>
              </div>
              <Button>发送问题</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function ResumePage() {
  const doneCount = lessonNodes.filter(x => x.state === 'done').length
  const progress = Math.round((doneCount / lessonNodes.length) * 100)
  const [tab, setTab] = useState('resume')

  return (
    <div className="page-stack">
      <SectionTitle
        title="进度续接与节奏调整"
        desc="学生提问后自动回到原知识节点，并根据理解程度补充未掌握内容"
        action={<Button ghost>查看续接策略</Button>}
      />

      <div className="grid-two secondary-grid">
        <Card>
          <div className="card-header">
            <h3><Clock3 size={18} /> 知识节点时间轴</h3>
            <p>问答中断前后自动定位原讲授节点</p>
          </div>
          <div className="tiny-card">
            <div className="between small muted"><span>课程进度</span><span>{progress}%</span></div>
            <div className="top-gap"><ProgressBar value={progress} /></div>
          </div>
          <div className="timeline">
            {lessonNodes.map(node => (
              <div className="timeline-item" key={node.time}>
                <div className="timeline-mark">
                  {node.state === 'done' ? <CheckCircle2 size={18} className="mark-done" /> : node.state === 'current' ? <AlertCircle size={18} className="mark-current" /> : <span className="mark-dot" />}
                  <span className="line" />
                </div>
                <div className="timeline-card">
                  <div className="between">
                    <div className="feature-title">{node.title}</div>
                    <Badge>{node.time}</Badge>
                  </div>
                  <div className="muted small top-gap">{node.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3><RefreshCcw size={18} /> 智能续接决策</h3>
            <p>根据学生理解程度，选择继续、补讲或切换案例</p>
          </div>

          <div className="mini-grid three">
            {[
              ['当前节点', '知识点二'],
              ['理解评估', '中等偏弱'],
              ['续接策略', '补讲后继续']
            ].map(([k, v]) => (
              <div className="tiny-card" key={k}>
                <div className="muted small">{k}</div>
                <div className="feature-title top-gap">{v}</div>
              </div>
            ))}
          </div>

          <div className="tabs top-gap">
            {[
              ['resume', '续接建议'],
              ['patch', '补讲内容'],
              ['pace', '节奏调整']
            ].map(([key, label]) => (
              <button key={key} className={`tab-btn ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>{label}</button>
            ))}
          </div>

          <div className="tab-panel">
            {tab === 'resume' && '当前问答聚焦“递归为什么依赖栈”，系统判定学生对“执行现场保存”理解不稳，因此先回到“函数调用栈”节点补讲 45 秒，再恢复原案例讲授。'}
            {tab === 'patch' && '建议补充内容：增加一段“主函数 → A函数 → B函数”的调用链动画，对比展示入栈与出栈顺序，并在结尾加入一个选择题验证理解。'}
            {tab === 'pace' && '节奏调整策略：将当前模块语速从 1.1x 调整为 0.95x，减少一次性信息量；下一段转场前加入 5 秒停顿，提示学生完成思考后再进入新知识点。'}
          </div>

          <div className="mini-grid three">
            <Button>执行续接</Button>
            <Button ghost>切换为教师确认</Button>
            <Button ghost>导出续接日志</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function ResourcePage() {
  return (
    <div className="page-stack">
      <SectionTitle
        title="资源与知识库中心"
        desc="面向赛题要求展示本地知识库、素材管理与 RAG 检索支撑能力"
        action={<Button>新增知识库</Button>}
      />

      <div className="grid-two equal-grid">
        <Card>
          <div className="card-header">
            <h3><Library size={18} /> 知识库分层</h3>
            <p>课程资源、教师资料、历史问答与示例案例统一入库</p>
          </div>
          <div className="stack-list">
            {[
              ['课程知识库', '348 份', '教材章节、课件拆解、重点难点结构化结果'],
              ['教师风格库', '26 份', '讲授语气、版式风格、常用案例与提问习惯'],
              ['问答案例库', '3,280 条', '历史问答、误区解答、追问模板与高频问题'],
              ['互动素材库', '168 个', '动画创意、小游戏模板、课堂互动题']
            ].map(([a, b, c]) => (
              <div className="knowledge-card" key={a}>
                <div className="between">
                  <div className="feature-title">{a}</div>
                  <Badge>{b}</Badge>
                </div>
                <div className="muted small top-gap">{c}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3><Search size={18} /> 检索增强演示</h3>
            <p>从课件、问答与知识库中召回最相关内容，提升回答精准度</p>
          </div>
          <div className="tiny-card">
            <div className="muted small">检索问题</div>
            <div className="feature-title top-gap">“为什么递归更依赖栈而不是队列？”</div>
          </div>
          <div className="stack-list top-gap">
            {[
              ['课件第8页：函数调用栈示意', '相似度 0.96'],
              ['教师讲义：递归与栈帧解释段落', '相似度 0.92'],
              ['历史问答：学生关于回退机制的追问', '相似度 0.88']
            ].map(([a, b]) => (
              <div className="file-row" key={a}>
                <div className="small">{a}</div>
                <Badge>{b}</Badge>
              </div>
            ))}
          </div>
          <div className="success-box top-gap">
            最终回答将优先引用当前课件节点内容，其次补充教师讲义与历史高质量问答，从而保证和当前所学内容强相关。
          </div>
        </Card>
      </div>
    </div>
  )
}

function AnalyticsPage() {
  return (
    <div className="page-stack">
      <SectionTitle
        title="教学分析与效果评估"
        desc="面向教师与平台管理员展示解析效果、问答热度与学习表现"
        action={<Button ghost>导出分析报告</Button>}
      />

      <div className="mini-grid four">
        {[
          ['本周生成智课', '42'],
          ['累计问答次数', '1,286'],
          ['高频困惑知识点', '递归调用'],
          ['教师满意度', '94%']
        ].map(([a, b]) => (
          <Card key={a}><div className="muted small">{a}</div><div className="stat-value top-gap">{b}</div></Card>
        ))}
      </div>

      <div className="grid-two secondary-grid">
        <Card>
          <div className="card-header">
            <h3><BarChart3 size={18} /> 课堂数据看板</h3>
            <p>展示问答分布、理解波峰波谷与内容改进建议</p>
          </div>
          <div className="mini-grid three">
            {[
              ['知识点一', 88],
              ['知识点二', 71],
              ['递归案例', 63]
            ].map(([name, val]) => (
              <div className="knowledge-card" key={name}>
                <div className="muted small">{name}</div>
                <div className="stat-value small-gap">{val}%</div>
                <div className="top-gap"><ProgressBar value={val} /></div>
              </div>
            ))}
          </div>
          <div className="script-box top-gap">
            分析建议：学生在“递归依赖栈”的理解上出现明显波动，建议在下一版智课中增加“图解调用栈变化”的动画，并把生活化案例提前到知识点二前面。
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3><Users size={18} /> 教师反馈摘要</h3>
            <p>收集试用反馈，支撑赛题中的用户体验测评材料</p>
          </div>
          <div className="stack-list">
            {[
              ['王老师', '最喜欢“脚本可编辑 + 自动生成互动问题”这两个功能，节省备课时间明显。'],
              ['刘老师', '希望后续能直接读取学习通课程目录，减少手动配置步骤。'],
              ['陈老师', '问答与当前课件内容关联度很高，续接功能对自主学习特别有帮助。']
            ].map(([name, text]) => (
              <div className="tiny-card" key={name}>
                <div className="feature-title">{name}</div>
                <div className="muted small top-gap">{text}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="page-stack">
      <SectionTitle
        title="泛雅集成配置"
        desc="展示与泛雅平台/学习通的页面嵌入、接口调用与部署思路"
        action={<Button>保存配置</Button>}
      />

      <div className="grid-two equal-grid">
        <Card>
          <div className="card-header">
            <h3>平台接入参数</h3>
            <p>轻量化嵌入到泛雅 Web 或移动端页面</p>
          </div>
          <div className="stack-list">
            {[
              ['应用名称', 'Fanya AI SmartCourse'],
              ['运行端', 'Web / 学习通移动端'],
              ['接口风格', '异步 REST API + 文件上传回调'],
              ['鉴权方式', '课程级 Token / 用户级 Session'],
              ['导出格式', '.pptx / .docx / html5 / mp4']
            ].map(([a, b]) => (
              <div className="file-row" key={a}><div className="muted small">{a}</div><div className="feature-title">{b}</div></div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="card-header">
            <h3>功能接口清单</h3>
            <p>满足赛题中“提供不少于 10 个功能接口”的要求</p>
          </div>
          <div className="mini-grid two">
            {[
              '课件上传接口',
              '课件解析接口',
              '知识点抽取接口',
              '脚本生成接口',
              '讲授启动接口',
              '语音问答接口',
              '文本问答接口',
              '进度续接接口',
              '学习记录接口',
              '成果导出接口',
              '教师编辑保存接口',
              '分析报表接口'
            ].map(item => <div className="tiny-card small" key={item}>{item}</div>)}
          </div>
        </Card>
      </div>

      <Card>
        <div className="card-header">
          <h3>建议后端架构</h3>
          <p>便于你们后续真正开发成比赛可演示 Demo</p>
        </div>
        <div className="mini-grid four">
          {[
            ['前端层', 'Vue3 / React + ECharts + WebSocket'],
            ['AI服务层', 'RAG 检索、课件解析、脚本生成、问答编排'],
            ['业务层', '课程管理、资源管理、学习记录、导出服务'],
            ['数据层', 'MySQL / Redis / 向量库 / 对象存储']
          ].map(([a, b]) => (
            <div className="step-card" key={a}>
              <div className="muted small">{a}</div>
              <div className="feature-title top-gap">{b}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeLabel = useMemo(() => navItems.find(n => n.key === page)?.label || '平台总览', [page])

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="topbar">
          <div className="top-left">
            <button className="mobile-nav-btn" onClick={() => setMobileOpen(!mobileOpen)}>
              <PanelLeft size={18} />
            </button>
            <div className="icon-box dark"><GraduationCap size={18} /></div>
            <div>
              <div className="muted small">第十七届服创 A12 赛题原型平台</div>
              <div className="top-title">基于泛雅平台的 AI 互动智课生成与实时问答系统</div>
            </div>
          </div>
          <div className="top-right">
            <div className="search-box">
              <Search size={16} />
              <input placeholder="搜索课程、知识点、问答记录..." />
            </div>
            <Button>查看方案亮点</Button>
          </div>
        </header>

        <div className="layout-grid">
          <SideNav page={page} setPage={setPage} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

          <motion.main
            key={page}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="main-content"
          >
            <Card className="page-chip-row">
              <div>
                <div className="muted small">当前页面</div>
                <div className="feature-title top-gap">{activeLabel}</div>
              </div>
              <div className="btn-row wrap">
                <Badge>教师视角</Badge>
                <Badge>课程演示</Badge>
                <Badge>竞赛答辩版</Badge>
              </div>
            </Card>

            {page === 'dashboard' && <DashboardPage setPage={setPage} />}
            {page === 'generate' && <GeneratePage />}
            {page === 'lesson' && <LessonPage />}
            {page === 'resume' && <ResumePage />}
            {page === 'resource' && <ResourcePage />}
            {page === 'analytics' && <AnalyticsPage />}
            {page === 'settings' && <SettingsPage />}
          </motion.main>
        </div>
      </div>
    </div>
  )
}
