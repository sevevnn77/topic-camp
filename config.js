/**
 * TopicCamp - 参与型话题纵深专题框架
 * 
 * 核心设计：
 * 1. 编辑构建认知框架（权威）
 * 2. 用户选择阵营表达（参与）
 * 3. 内容精选限量展示（品质）
 * 
 * 轻量化机制，保留形式感，无强制门槛
 */

const TOPIC_CAMP_CONFIG = {
  // ========== 系统配置 ==========
  system: {
    name: "TopicCamp",
    version: "1.0.0",
    description: "参与型话题纵深专题框架"
  },

  // ========== ① 话题锚点 ==========
  anchor: {
    title: "话题标题",
    subtitle: "副标题/一句话概括",
    definition: "清晰界定话题范围和内涵，帮助用户快速理解我们在讨论什么",
    stage: "爆发期",
    stageOptions: ["萌芽期", "升温期", "爆发期", "成熟期", "分化期"],
    tags: ["标签一", "标签二", "标签三"],
    updatedAt: "2026.02.24"
  },

  // ========== ② 核心判断（编辑权威）==========
  coreJudgment: {
    title: "核心观点标题",
    summary: "用一句话概括核心判断",
    arguments: [
      {
        label: "论据一",
        fact: "客观事实/数据",
        interpretation: "编辑解读"
      },
      {
        label: "论据二", 
        fact: "客观事实/数据",
        interpretation: "编辑解读"
      },
      {
        label: "论据三",
        fact: "客观事实/数据", 
        interpretation: "编辑解读"
      }
    ],
    conclusion: "总结性判断"
  },

  // ========== ③ 深度内容（核心）==========
  contents: {
    categories: ["精选", "数据", "观点", "访谈"],
    featured: [
      {
        title: "精选文章标题",
        source: "来源",
        date: "2026.02.24",
        category: "精选",
        excerpt: "文章摘要...",
        url: "#"
      },
      {
        title: "数据报告标题",
        source: "来源",
        date: "2026.02.20", 
        category: "数据",
        excerpt: "报告摘要...",
        url: "#"
      }
    ],
    // 候选池（后台自动收集，编辑确认后上线）
    candidates: []
  },

  // ========== ④ 多元视角（阵营）==========
  camps: {
    topic: "核心争议焦点是什么？",
    sides: [
      {
        id: "camp1",
        name: "阵营A名称",
        position: "核心主张",
        arguments: ["论据一", "论据二", "论据三"],
        supporters: 1280,
        color: "#00d4ff"
      },
      {
        id: "camp2", 
        name: "阵营B名称",
        position: "核心主张",
        arguments: ["论据一", "论据二"],
        supporters: 956,
        color: "#7c3aed"
      },
      {
        id: "camp3",
        name: "阵营C名称", 
        position: "核心主张",
        arguments: ["论据一"],
        supporters: 432,
        color: "#f59e0b"
      }
    ]
  },

  // ========== ⑤ 讨论区 ==========
  discussion: {
    totalComments: 328,
    hotComments: [
      {
        id: 1,
        campId: "camp1",
        user: "用户昵称",
        avatar: "",
        content: "评论内容...",
        likes: 128,
        time: "2小时前"
      },
      {
        id: 2,
        campId: "camp2", 
        user: "用户昵称",
        avatar: "",
        content: "评论内容...",
        likes: 96,
        time: "5小时前"
      }
    ]
  }
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TOPIC_CAMP_CONFIG;
}
