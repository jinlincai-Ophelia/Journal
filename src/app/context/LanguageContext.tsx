import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'zh';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<string, Record<Language, string>> = {
  // Hero
  'hero.tag': {
    en: 'Reclaiming My Path',
    zh: '重掌人生航向'
  },
  'hero.title.prefix': {
    en: 'No More Confusion in',
    zh: '不再迷茫的'
  },
  'hero.quote': {
    en: '"If I see myself as a victim, I will never find my way out."',
    zh: '“如果我觉得自己是受害者，我就永远走不出来。”'
  },
  'hero.description': {
    en: 'This timeline is not just a record of the past, but a declaration of war against uncertainty. I am breaking the cycle. I am taking control.',
    zh: '这不仅是对过去的时间轴记录，更是对不确定性的宣战。我要打破循环，我要掌控自己的人生。'
  },
  
  // Outlook
  'outlook.tag': {
    en: '2027: The Year of Clarity',
    zh: '2027：清醒之年'
  },
  'outlook.description': {
    en: 'I refuse to let the confusion of my early 20s define my future. The setbacks, the heartbreaks, and the career challenges were not roadblocks, but lessons. I am stepping out of the victim mindset and into a future where I define my own worth.',
    zh: '我拒绝让我20几岁的迷茫定义我的未来。那些挫折、心碎和职业挑战不是路障，而是课题。我正在走出受害者心态，迈向一个由我自己定义价值的未来。'
  },
  'outlook.courage.title': {
    en: 'Courage',
    zh: '勇气'
  },
  'outlook.courage.desc': {
    en: 'To face uncertainty without fear and embrace the unknown.',
    zh: '无畏地面对不确定性，拥抱未知。'
  },
  'outlook.action.title': {
    en: 'Action',
    zh: '行动'
  },
  'outlook.action.desc': {
    en: 'To move forward proactively, not waiting for opportunities but creating them.',
    zh: '主动出击，不再等待机会，而是创造机会。'
  },
  'outlook.resilience.title': {
    en: 'Resilience',
    zh: '韧性'
  },
  'outlook.resilience.desc': {
    en: 'To bounce back stronger from every fall, knowing my value is inherent.',
    zh: '从每一次跌倒中更强地站起来，深知我的价值与生俱来。'
  },
  'outlook.button': {
    en: 'I Am Ready',
    zh: '我准备好了'
  },

  // Goals
  'goals.title': {
    en: '2026 Daily Tracker',
    zh: '2026 每日追踪'
  },
  'goals.log_today': {
    en: 'Log Today',
    zh: '记录今天'
  },
  'goals.french': {
    en: 'French A2 & Daily Log',
    zh: '法语 A2 & 每日记录'
  },
  'goals.french.desc': {
    en: 'Mark every day you study French. Click any date to write a journal entry.',
    zh: '点亮每一个学习法语的日子。点击任意日期写下你的日记。'
  },
  'goals.paintings': {
    en: '100 Acrylic Paintings',
    zh: '100 幅丙烯画'
  },
  'goals.paintings.desc': {
    en: 'Click a square to mark it as complete.',
    zh: '点击格子点亮你的作品。'
  },
  'goals.xhs.followers': {
    en: 'Xiaohongshu Followers',
    zh: '小红书涨粉'
  },
  'goals.xhs.followers.desc': {
    en: 'Target: 10,000. Focus on the process, check the result at the end of 2026.',
    zh: '目标：1W 粉。专注于过程，2026年底验收成果。'
  },
  'goals.posts': {
    en: '100 XHS Posts',
    zh: '100 条小红书笔记'
  },

  // Habits
  'habits.title': {
    en: 'Weekly Habits',
    zh: '每周习惯'
  },
  'habits.subtitle': {
    en: 'Consistency is the key to success.',
    zh: '坚持是成功的关键。'
  },
  'habits.new.placeholder': {
    en: 'New habit...',
    zh: '新习惯...'
  },
  'habits.add': {
    en: 'Add',
    zh: '添加'
  },
  'habits.empty.title': {
    en: 'No habits yet',
    zh: '还没有习惯'
  },
  'habits.empty.desc': {
    en: 'Start building your streak today!',
    zh: '今天就开始建立你的习惯吧！'
  },
  'habits.edit': {
    en: 'Edit Habit',
    zh: '编辑习惯'
  },
  'habits.bilibili': {
    en: 'Bilibili Videos',
    zh: 'B站视频'
  },

  // Achievements
  'achievements.title': {
    en: '2026 Achievements',
    zh: '2026 成就榜'
  },
  'achievements.cinephile': {
    en: 'Cinephile Website',
    zh: 'Cinephile 电影网站'
  },
  'achievements.cinephile.desc': {
    en: 'Design and build a dedicated platform for film enthusiasts.',
    zh: '设计并构建一个专注于电影爱好者的平台。'
  },
  'achievements.portfolio': {
    en: 'Portfolio Website',
    zh: '个人作品集网站'
  },
  'achievements.portfolio.desc': {
    en: 'A showcase of my journey, skills, and projects (You are here!).',
    zh: '展示我的旅程、技能和项目的窗口（就是这里！）。'
  },
  'achievements.status.pending': {
    en: 'In Progress',
    zh: '进行中'
  },
  'achievements.status.completed': {
    en: 'Completed',
    zh: '已完成'
  },

  // Footer
  'footer.text': {
    en: 'Recorded in Jan 2026. A snapshot of my 20s.',
    zh: '记录于 2026 年 1 月。我 20 几岁的快照。'
  },
  
  // Months
  'month.0': { en: 'Jan', zh: '一月' },
  'month.1': { en: 'Feb', zh: '二月' },
  'month.2': { en: 'Mar', zh: '三月' },
  'month.3': { en: 'Apr', zh: '四月' },
  'month.4': { en: 'May', zh: '五月' },
  'month.5': { en: 'Jun', zh: '六月' },
  'month.6': { en: 'Jul', zh: '七月' },
  'month.7': { en: 'Aug', zh: '八月' },
  'month.8': { en: 'Sep', zh: '九月' },
  'month.9': { en: 'Oct', zh: '十月' },
  'month.10': { en: 'Nov', zh: '十一月' },
  'month.11': { en: 'Dec', zh: '十二月' },

  // Timeline events
  'event.1.title': { en: 'London: The Master\'s Journey', zh: '伦敦：硕士求学之旅' },
  'event.1.desc': { en: 'Studied abroad in London and successfully obtained my Master\'s degree. A time of academic growth.', zh: '在伦敦留学并成功拿下研究生学位。一段学术成长的时光。' },
  
  'event.2.title': { en: 'Beijing: Highs & Heartbreak', zh: '北京：高薪与心碎' },
  'event.2.desc': { en: 'Secured a high-paying job in Beijing. However, this period was marked by the pain of a long-distance relationship, a breakup, and heartbreak.', zh: '在北京获得一份高薪工作。然而，这段时期充满了异地恋、分手和痛苦心碎的印记。' },

  'event.3.title': { en: 'The First Fall', zh: '人生第一次跌倒' },
  'event.3.desc': { en: 'Experienced being laid off for the first time in my life. A moment of uncertainty.', zh: '人生第一次经历裁员。充满了不确定性的时刻。' },

  'event.4.title': { en: 'Return to London', zh: '重返伦敦' },
  'event.4.desc': { en: 'Went back to London to apply for the PSW visa and start the job hunt. Briefly returned to China before heading back in February.', zh: '回到伦敦办理 PSW 签证并开始求职。短暂回国一阵子，2月再次前往伦敦。' },

  'event.4.5.title': { en: 'Another Heartbreak', zh: '再次心碎' },
  'event.4.5.desc': { en: 'Experienced another breakup shortly after returning to London. A difficult emotional blow amidst the pressure of settling down.', zh: '2月再次回到伦敦后，经历另一次分手。在安顿下来的压力中，遭受沉重的情感打击。' },

  'event.4.8.title': { en: 'The Landlord Nightmare', zh: '恶房东一家' },
  'event.4.8.desc': { en: 'Encountered a terrible landlord family. A stressful living situation that tested my patience and resilience.', zh: '遇到了恶心的房东一家。糟糕的居住环境极大考验了我的耐心和韧性。' },

  'event.5.title': { en: 'A New Connection', zh: '新的连接' },
  'event.5.desc': { en: 'Met S. A bright spot amidst the job hunting grind.', zh: '3月底认识 S。在艰难求职中遇到的一抹亮色。' },

  'event.6.title': { en: 'UCL Journey Begins', zh: 'UCL 旅程开始' },
  'event.6.desc': { en: 'Started working at UCL. The contract was intermittent, marking the start of a new professional chapter.', zh: '5月份开始去 UCL 工作。合同断断续续，标志着新职业篇章的开始。' },

  'event.7.title': { en: 'Brief Homecoming', zh: '短暂归乡' },
  'event.7.desc': { en: 'Returned to China for a short period before the final stint at UCL.', zh: '2025年1月回国一阵子，随后准备最后一次前往 UCL。' },

  'event.8.title': { en: 'The End of UCL', zh: '告别 UCL' },
  'event.8.desc': { en: 'Returned to UCL for the final months of work. The contract officially ended in June.', zh: '4月回 UCL 工作到6月，合同彻底结束。' },

  'event.9.title': { en: 'Office Politics', zh: '职场内斗' },
  'event.9.desc': { en: 'Faced workplace politics. Despite ranking first in the interview, I lost the job opportunity. A harsh lesson.', zh: '遭遇办公室内斗。哪怕面试第一也失去工作机会。残酷的一课。' },

  'event.10.title': { en: 'Finding My Way', zh: '寻找方向' },
  'event.10.desc': { en: 'Returned to China. Learned web development and ran self-media accounts. Teaching adult students (one is a tech company founder), though children students are intermittent.', zh: '8月回国。学了做网页和自媒体账号。教授成人英语（其中一个是科技公司创始人），但儿童学生断断续续。' },

  'event.11.title': { en: 'New Beginnings & Actions', zh: '新的开始与行动' },
  'event.11.desc': { en: 'Submitted resumes to LSE and an EduTech company (Jan 8). Focusing on "AI for Everyone" course and interview prep (Jan 9). Waiting for Jeff\'s recommendation.', zh: '1月8日向 LSE 和一家教育科技公司投递了简历。1月9日（今天）专注于看完 Coursera 上的《AI for Everyone》并琢磨面试技巧。等待 Jeff 的推荐。' },

  // Harvest / Takeaways
  'harvest.title': { en: 'Harvest & Reflections', zh: '收获与复盘' },
  'harvest.add': { en: 'Add Note', zh: '添加笔记' },
  'harvest.category': { en: 'Category / Source', zh: '分类 / 来源' },
  'harvest.category.placeholder': { en: 'e.g. Little Red Book, Web Dev', zh: '例如：小红书、网页开发' },
  'harvest.content': { en: 'Key Takeaway', zh: '核心收获' },
  'harvest.content.placeholder': { en: 'What did you gain? What did you learn?', zh: '你收获了什么？学到了什么？' },
  'harvest.edit': { en: 'Edit Harvest', zh: '编辑笔记' },
  'harvest.new': { en: 'New Harvest', zh: '新建笔记' },
  'harvest.desc': { en: 'Record a key takeaway, learning, or opportunity.', zh: '记录关键的收获、学习心得或机会。' },
  'harvest.delete.confirm': { en: 'Delete this harvest?', zh: '确定删除这条收获吗？' },
  'harvest.empty': { en: 'No harvests recorded yet. What did you learn?', zh: '暂无记录。你最近学到了什么？' },

  // Daily Log Dialog
  'log.dialog.title': { en: 'Daily Journal Entry', zh: '每日日记' },
  'log.mood': { en: 'Today\'s Mood', zh: '今日心情' },
  'log.mood.placeholder': { en: 'How are you feeling?', zh: '此刻感觉如何？' },
  'log.notes': { en: 'Today\'s Notes', zh: '今日随笔' },
  'log.notes.placeholder': { en: 'Record what you did today...', zh: '记录今天发生了什么...' },
  'log.save': { en: 'Save', zh: '保存' },
  'log.cancel': { en: 'Cancel', zh: '取消' },

  // Categories
  'cat.Education': { en: 'Education', zh: '教育' },
  'cat.Work': { en: 'Work', zh: '工作' },
  'cat.Love': { en: 'Love', zh: '情感' },
  'cat.Life': { en: 'Life', zh: '生活' },

  // Verification 2027
  'verification.title': { en: '2027 New Year Verification', zh: '2027元旦验证' },
  'verification.xhs': { en: 'Little Red Book', zh: '小红书' },
  'verification.xhs.target': { en: '10k Fans', zh: '1W 粉丝' },
  'verification.salary': { en: 'Annual Salary', zh: '年薪' },
  'verification.salary.target': { en: '500k', zh: '50W' },
  'verification.french': { en: 'French', zh: '法语' },
  'verification.french.target': { en: 'A2/B1 Cert', zh: 'A2/B1 证书' },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('zh');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
  };

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
// End of Context