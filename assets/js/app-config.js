// 首页工具与内容模块配置文件
// 后期新增/删除工具、替换图片/视频，优先改这里，不需要改 index.html。
window.APP_CONFIG = {
  tools: [
    { id: 'weight', label: '体重记录', icon: 'assets/icons/pastel3d/weight.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'checkup', label: '产检表', icon: 'assets/icons/pastel3d/checkup.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'kick', label: '数胎动', icon: 'assets/icons/pastel3d/fetal-move.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'food', label: '能不能吃', icon: 'assets/icons/pastel3d/nutrition.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'music', label: '音乐天地', icon: 'assets/icons/pastel3d/music.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'calendar', label: '孕期日历', icon: 'assets/icons/pastel3d/calendar.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'bag', label: '待产包', icon: 'assets/icons/pastel3d/hospital-bag.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'remind', label: '产检提醒', icon: 'assets/icons/pastel3d/reminder.svg', action: 'tool', enabled: true, fixed: false },
    { id: 'panorama', label: '全景导览', icon: 'assets/icons/pastel3d/hospital-map.svg', action: 'panorama', enabled: true, fixed: false },
    { id: 'expert-course', label: '专家课程', icon: 'assets/icons/pastel3d/course.svg', action: 'module', enabled: true, fixed: false },
    { id: 'encyclopedia', label: '孕育百科', icon: 'assets/icons/pastel3d/encyclopedia.svg', action: 'module', enabled: true, fixed: false },
    { id: 'treasure-tips', label: '百宝锦囊', icon: 'assets/icons/pastel3d/tips.svg', action: 'module', enabled: true, fixed: false }
  ],
  modules: {
    'expert-course': {
      title: '专家课程',
      subtitle: '可放置医生课程、直播回放、孕妇课堂视频',
      cover: 'assets/media/expert-course-cover.jpg',
      video: 'assets/media/expert-course-demo.mp4',
      items: [
        { title: '孕早期营养与产检重点', desc: '建议后期替换为真实专家视频或医院课程链接。', tag: '课程' },
        { title: '孕晚期分娩准备课', desc: '支持视频、图片、图文说明扩展。', tag: '课堂' }
      ]
    },
    'encyclopedia': {
      title: '孕育百科',
      subtitle: '按孕周、产检、营养、护理分类维护百科内容',
      cover: 'assets/media/encyclopedia-cover.jpg',
      items: [
        { title: '孕周知识', desc: '每周胎儿发育、妈妈变化、注意事项。', tag: '孕周' },
        { title: '产检解读', desc: 'B 超、血常规、糖耐等常见检查说明。', tag: '产检' }
      ]
    },
    'treasure-tips': {
      title: '百宝锦囊',
      subtitle: '沉淀孕期实用清单、避坑指南和待办提醒',
      cover: 'assets/media/treasure-tips-cover.jpg',
      items: [
        { title: '待产清单', desc: '妈妈用品、宝宝用品、证件资料分区整理。', tag: '清单' },
        { title: '孕期小贴士', desc: '睡眠、饮食、情绪、运动等高频问题。', tag: '锦囊' }
      ]
    }
  }
};
