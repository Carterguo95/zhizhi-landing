import {
  BookOpen,
  CalendarDays,
  FileText,
  Footprints,
  Layers,
  ListChecks,
  MessagesSquare,
  SunMedium,
  UsersRound,
} from "lucide-react";

export const tours = [
  {
    label: "看自己",
    question: "换了主管，要不要多接点活？",
    tone: "#91ccff",
    steps: [
      {
        icon: Layers,
        name: "主动洞察",
        image: "insights",
        text: "还没想好怎么问，知之先提醒你留意考核标准的变化。",
      },
      {
        icon: FileText,
        name: "完整解读",
        image: "reading",
        text: "补充出生资料后，可以结合大运和流月，看看眼下为什么值得先问清要求。",
      },
      {
        icon: MessagesSquare,
        name: "继续追问",
        image: "follow-up",
        text: "「怎么问清交付标准，又不让人觉得我在推活？」",
      },
      {
        icon: Footprints,
        name: "回看足迹",
        image: "footprints",
        text: "读过的内容可以回看和收藏。已建档的用户还能对符合条件的命盘解读做印证。",
      },
    ],
  },
  {
    label: "看关系",
    question: "明明聊得来，怎么总是错过？",
    tone: "#f5aec9",
    steps: [
      {
        icon: UsersRound,
        name: "双人合盘",
        image: "synastry",
        text: "对照两个人的八字，换位看看，谁想马上说开，谁需要时间。",
      },
      {
        icon: MessagesSquare,
        name: "关系追问",
        image: "relationship",
        text: "「我想确认这段关系，怎么开口才不会让对方有压力？」",
      },
    ],
  },
  {
    label: "看时机",
    question: "机会来了，什么时候开口好？",
    tone: "#8bdfcf",
    steps: [
      {
        icon: SunMedium,
        name: "今日节奏",
        image: "home",
        text: "工作、财运、感情、人际和心境，今天哪件事最值得花精力？",
      },
      {
        icon: ListChecks,
        name: "今日场景",
        image: "today",
        text: "临时来了新任务，先问清截止时间，再看手上的安排能不能挪。",
      },
      {
        icon: BookOpen,
        name: "每月指南",
        image: "book",
        text: "翻开每月指南，看看哪一旬适合准备，哪一旬适合争取。",
      },
      {
        icon: CalendarDays,
        name: "关键日期",
        image: "dates",
        text: "留意指南标出的关键日期，给汇报、见面和收尾留出时间。",
      },
    ],
  },
];
