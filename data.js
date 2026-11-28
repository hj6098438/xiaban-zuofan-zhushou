// 下班做饭助手 · 菜品数据库（1 人份）
// taste: 主口味 下饭 / 清淡 / 辣；time: 预计分钟；type: 荤菜 / 素菜 / 主食 / 汤
// mainIngredients: 用于和用户冰箱食材匹配的主料关键词
const DISHES = [
  {
    id: "shuizhu-roupian", name: "水煮肉片", taste: "辣", time: 30, type: "荤菜",
    mainIngredients: ["猪肉", "豆芽", "生菜"],
    ingredients: [
      { name: "猪里脊", amount: 150, unit: "g" }, { name: "豆芽", amount: 100, unit: "g" },
      { name: "生菜", amount: 50, unit: "g" }, { name: "干辣椒", amount: 8, unit: "个" },
      { name: "花椒", amount: 1, unit: "小勺" }, { name: "郫县豆瓣酱", amount: 1, unit: "大勺" },
      { name: "姜", amount: 3, unit: "片" }, { name: "蒜", amount: 3, unit: "瓣" },
      { name: "生抽", amount: 1, unit: "大勺" }, { name: "淀粉", amount: 1, unit: "小勺" },
      { name: "鸡蛋清", amount: 0.5, unit: "个" }, { name: "食用油", amount: 3, unit: "大勺" }
    ],
    steps: [
      { text: "猪里脊逆纹切薄片，加生抽、淀粉、蛋清抓匀，腌 10 分钟", time: "10分钟", heat: "—" },
      { text: "豆芽、生菜入开水焯 1 分钟，捞出铺在碗底", time: "2分钟", heat: "大火" },
      { text: "热油下豆瓣酱、姜蒜末炒出红油，加 400ml 清水煮开", time: "3分钟", heat: "中火" },
      { text: "肉片一片片下锅，变色后连汤倒入碗中", time: "2分钟", heat: "中火" },
      { text: "表面撒干辣椒段、花椒、蒜末，浇一勺烧到冒烟的热油激香", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "huangmen-ji", name: "黄焖鸡", taste: "下饭", time: 30, type: "荤菜",
    mainIngredients: ["鸡肉", "土豆", "青椒"],
    ingredients: [
      { name: "鸡腿", amount: 1, unit: "只（约250g）" }, { name: "土豆", amount: 1, unit: "个" },
      { name: "青椒", amount: 1, unit: "个" }, { name: "干香菇", amount: 4, unit: "朵" },
      { name: "姜", amount: 4, unit: "片" }, { name: "冰糖", amount: 5, unit: "颗" },
      { name: "生抽", amount: 2, unit: "大勺" }, { name: "老抽", amount: 0.5, unit: "大勺" },
      { name: "料酒", amount: 1, unit: "大勺" }, { name: "干辣椒", amount: 2, unit: "个" }
    ],
    steps: [
      { text: "鸡腿剁块冷水下锅，加料酒焯水去沫，香菇泡发，土豆切滚刀块", time: "5分钟", heat: "大火" },
      { text: "热油下冰糖小火炒出糖色，下鸡块翻炒上色", time: "3分钟", heat: "小火转中火" },
      { text: "加姜片、干辣椒、生抽、老抽，加热水没过鸡块，放入香菇", time: "2分钟", heat: "大火" },
      { text: "下土豆块，转中小火焖 15 分钟到土豆软糯", time: "15分钟", heat: "中小火" },
      { text: "下青椒块，大火收汁到浓稠即可", time: "3分钟", heat: "大火" }
    ]
  },
  {
    id: "lazi-ji", name: "辣子鸡", taste: "辣", time: 30, type: "荤菜",
    mainIngredients: ["鸡肉"],
    ingredients: [
      { name: "鸡腿", amount: 1, unit: "只（约250g）" }, { name: "干辣椒", amount: 20, unit: "个" },
      { name: "花椒", amount: 1, unit: "大勺" }, { name: "姜", amount: 3, unit: "片" },
      { name: "蒜", amount: 4, unit: "瓣" }, { name: "料酒", amount: 1, unit: "大勺" },
      { name: "生抽", amount: 1, unit: "大勺" }, { name: "淀粉", amount: 1, unit: "大勺" },
      { name: "白糖", amount: 0.5, unit: "小勺" }, { name: "白芝麻", amount: 1, unit: "小勺" },
      { name: "食用油", amount: 300, unit: "ml（炸制用，可回收）" }
    ],
    steps: [
      { text: "鸡腿去骨切 2cm 丁，加料酒、生抽、淀粉抓匀腌 15 分钟，干辣椒剪段去籽", time: "15分钟", heat: "—" },
      { text: "油烧到六成热下鸡丁，炸到金黄捞出；升高油温复炸 30 秒更酥脆", time: "5分钟", heat: "中大火" },
      { text: "留底油，小火下花椒、干辣椒段炒出香味（别炒糊）", time: "1分钟", heat: "小火" },
      { text: "下姜蒜片爆香，倒入鸡丁，加白糖大火翻炒均匀", time: "2分钟", heat: "大火" },
      { text: "撒白芝麻出锅", time: "1分钟", heat: "关火" }
    ]
  },
  {
    id: "hongshao-zhuti", name: "红烧猪蹄", taste: "下饭", time: 60, type: "荤菜",
    mainIngredients: ["猪蹄"],
    ingredients: [
      { name: "猪蹄", amount: 300, unit: "g" }, { name: "姜", amount: 5, unit: "片" },
      { name: "冰糖", amount: 8, unit: "颗" }, { name: "生抽", amount: 2, unit: "大勺" },
      { name: "老抽", amount: 1, unit: "大勺" }, { name: "料酒", amount: 2, unit: "大勺" },
      { name: "八角", amount: 1, unit: "个" }, { name: "桂皮", amount: 1, unit: "小段" },
      { name: "香叶", amount: 2, unit: "片" }, { name: "干辣椒", amount: 2, unit: "个" }
    ],
    steps: [
      { text: "猪蹄冷水下锅加料酒、姜片焯 5 分钟，捞出洗净浮沫", time: "8分钟", heat: "大火" },
      { text: "热油下冰糖小火炒糖色，下猪蹄翻炒裹匀", time: "3分钟", heat: "小火" },
      { text: "加生抽、老抽、香料和热水没过猪蹄，大火烧开", time: "3分钟", heat: "大火" },
      { text: "转小火加盖炖 40 分钟，到筷子能轻松扎透", time: "40分钟", heat: "小火" },
      { text: "开盖大火收汁到黏稠挂勺即可", time: "5分钟", heat: "大火" }
    ]
  },
  {
    id: "fenzheng-rou", name: "粉蒸肉", taste: "下饭", time: 45, type: "荤菜",
    mainIngredients: ["猪肉", "土豆"],
    ingredients: [
      { name: "五花肉", amount: 200, unit: "g" }, { name: "蒸肉米粉", amount: 60, unit: "g" },
      { name: "土豆", amount: 1, unit: "个" }, { name: "生抽", amount: 1, unit: "大勺" },
      { name: "老抽", amount: 0.5, unit: "大勺" }, { name: "料酒", amount: 1, unit: "大勺" },
      { name: "姜", amount: 3, unit: "片" }, { name: "腐乳汁", amount: 1, unit: "大勺" },
      { name: "白糖", amount: 0.5, unit: "小勺" }
    ],
    steps: [
      { text: "五花肉切 5mm 厚片，加生抽、老抽、料酒、腐乳汁、白糖、姜末腌 20 分钟", time: "20分钟", heat: "—" },
      { text: "米粉加少量水回潮，逐片裹在肉上，土豆切块铺碗底", time: "5分钟", heat: "—" },
      { text: "肉片码在土豆上，碗口盖盘子防进水", time: "2分钟", heat: "—" },
      { text: "水开后上锅，中大火蒸 35 分钟", time: "35分钟", heat: "中大火" },
      { text: "出锅撒葱花，趁热吃", time: "1分钟", heat: "关火" }
    ]
  },
  {
    id: "suanni-bairou", name: "蒜泥白肉", taste: "辣", time: 20, type: "荤菜",
    mainIngredients: ["猪肉", "黄瓜"],
    ingredients: [
      { name: "五花肉", amount: 180, unit: "g" }, { name: "黄瓜", amount: 0.5, unit: "根" },
      { name: "蒜", amount: 6, unit: "瓣" }, { name: "姜", amount: 3, unit: "片" },
      { name: "料酒", amount: 1, unit: "大勺" }, { name: "生抽", amount: 2, unit: "大勺" },
      { name: "辣椒油", amount: 2, unit: "大勺" }, { name: "香醋", amount: 1, unit: "小勺" },
      { name: "白糖", amount: 0.5, unit: "小勺" }, { name: "花椒粉", amount: 0.5, unit: "小勺" }
    ],
    steps: [
      { text: "五花肉整块冷水下锅，加姜、料酒煮 15 分钟，关火焖 5 分钟", time: "20分钟", heat: "中火" },
      { text: "蒜捣成泥，加生抽、辣椒油、香醋、白糖、花椒粉调成蒜泥汁", time: "3分钟", heat: "—" },
      { text: "肉放凉后切大薄片，黄瓜切薄片垫底", time: "3分钟", heat: "—" },
      { text: "肉片摆在黄瓜上，均匀淋上蒜泥汁即可", time: "1分钟", heat: "—" }
    ]
  },
  {
    id: "yuxiang-qiezi", name: "鱼香茄子", taste: "下饭", time: 20, type: "素菜",
    mainIngredients: ["茄子", "猪肉"],
    ingredients: [
      { name: "茄子", amount: 1, unit: "根（约250g）" }, { name: "猪肉末", amount: 50, unit: "g" },
      { name: "郫县豆瓣酱", amount: 1, unit: "大勺" }, { name: "蒜", amount: 3, unit: "瓣" },
      { name: "姜", amount: 2, unit: "片" }, { name: "生抽", amount: 1, unit: "大勺" },
      { name: "香醋", amount: 1, unit: "大勺" }, { name: "白糖", amount: 1, unit: "大勺" },
      { name: "淀粉", amount: 1, unit: "小勺" }, { name: "泡椒", amount: 2, unit: "个" }
    ],
    steps: [
      { text: "茄子切滚刀块，撒盐腌 10 分钟挤干水（省油不发黑）", time: "10分钟", heat: "—" },
      { text: "生抽、香醋、白糖、淀粉加 3 大勺水调成鱼香汁", time: "1分钟", heat: "—" },
      { text: "热油下茄子煎到边缘微焦盛出", time: "4分钟", heat: "中火" },
      { text: "底油下肉末炒散，加豆瓣酱、泡椒、姜蒜炒出红油", time: "2分钟", heat: "中火" },
      { text: "茄子回锅，淋鱼香汁大火收汁 1 分钟出锅", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "mapo-doufu", name: "麻婆豆腐", taste: "辣", time: 15, type: "荤菜",
    mainIngredients: ["豆腐", "猪肉"],
    ingredients: [
      { name: "嫩豆腐", amount: 1, unit: "盒（约300g）" }, { name: "猪肉末", amount: 60, unit: "g" },
      { name: "郫县豆瓣酱", amount: 1, unit: "大勺" }, { name: "花椒粉", amount: 1, unit: "小勺" },
      { name: "蒜", amount: 2, unit: "瓣" }, { name: "姜", amount: 2, unit: "片" },
      { name: "生抽", amount: 1, unit: "小勺" }, { name: "淀粉", amount: 1, unit: "小勺" },
      { name: "辣椒面", amount: 0.5, unit: "小勺" }
    ],
    steps: [
      { text: "豆腐切 2cm 块，入淡盐水焯 2 分钟去豆腥、定型", time: "3分钟", heat: "中火" },
      { text: "热油下肉末炒到酥香吐油", time: "2分钟", heat: "中火" },
      { text: "下豆瓣酱、姜蒜、辣椒面炒出红油，加 150ml 水烧开", time: "2分钟", heat: "中火" },
      { text: "滑入豆腐，中小火烧 4 分钟入味，推勺别炒勺防碎", time: "4分钟", heat: "中小火" },
      { text: "分两次淋水淀粉勾芡，出锅撒花椒粉和葱花", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "tangcu-paigu", name: "糖醋排骨", taste: "下饭", time: 35, type: "荤菜",
    mainIngredients: ["排骨"],
    ingredients: [
      { name: "猪肋排", amount: 250, unit: "g" }, { name: "冰糖", amount: 2, unit: "大勺" },
      { name: "香醋", amount: 3, unit: "大勺" }, { name: "生抽", amount: 2, unit: "大勺" },
      { name: "料酒", amount: 1, unit: "大勺" }, { name: "姜", amount: 3, unit: "片" },
      { name: "白芝麻", amount: 1, unit: "小勺" }
    ],
    steps: [
      { text: "排骨冷水下锅加料酒、姜焯水，捞出擦干", time: "5分钟", heat: "大火" },
      { text: "热油下排骨煎到两面微焦盛出", time: "4分钟", heat: "中火" },
      { text: "底油下冰糖小火炒糖色，下排骨裹匀，加生抽和热水没过排骨", time: "3分钟", heat: "小火转大火" },
      { text: "中小火加盖炖 20 分钟到肉软", time: "20分钟", heat: "中小火" },
      { text: "开盖大火收汁，最后沿锅边淋香醋，撒芝麻出锅", time: "3分钟", heat: "大火" }
    ]
  },
  {
    id: "suantang-feiniu", name: "酸汤肥牛", taste: "辣", time: 20, type: "荤菜",
    mainIngredients: ["肥牛卷", "金针菇"],
    ingredients: [
      { name: "肥牛卷", amount: 150, unit: "g" }, { name: "金针菇", amount: 100, unit: "g" },
      { name: "黄灯笼辣椒酱", amount: 2, unit: "大勺" }, { name: "泡椒", amount: 4, unit: "个" },
      { name: "蒜", amount: 3, unit: "瓣" }, { name: "姜", amount: 2, unit: "片" },
      { name: "白醋", amount: 1, unit: "大勺" }, { name: "白糖", amount: 0.5, unit: "小勺" },
      { name: "藤椒油", amount: 1, unit: "小勺" }
    ],
    steps: [
      { text: "肥牛卷入开水快速焯 20 秒变色捞出（去浮沫汤更清）", time: "2分钟", heat: "大火" },
      { text: "金针菇去根入锅底汤焯熟，铺碗底", time: "2分钟", heat: "大火" },
      { text: "热油下黄灯笼酱、泡椒、姜蒜炒香，加 400ml 水煮开", time: "3分钟", heat: "中火" },
      { text: "加白醋、白糖调酸度，下肥牛煮 1 分钟连汤倒入碗中", time: "2分钟", heat: "中火" },
      { text: "淋藤椒油，撒葱花即可", time: "1分钟", heat: "关火" }
    ]
  },
  {
    id: "xiangla-xia", name: "香辣虾", taste: "辣", time: 15, type: "荤菜",
    mainIngredients: ["虾", "土豆"],
    ingredients: [
      { name: "基围虾", amount: 200, unit: "g" }, { name: "土豆", amount: 1, unit: "个" },
      { name: "干辣椒", amount: 10, unit: "个" }, { name: "花椒", amount: 1, unit: "小勺" },
      { name: "郫县豆瓣酱", amount: 1, unit: "大勺" }, { name: "蒜", amount: 4, unit: "瓣" },
      { name: "姜", amount: 3, unit: "片" }, { name: "芹菜", amount: 1, unit: "根" },
      { name: "生抽", amount: 1, unit: "大勺" }, { name: "白糖", amount: 0.5, unit: "小勺" }
    ],
    steps: [
      { text: "虾开背去虾线，土豆切条泡水去淀粉", time: "5分钟", heat: "—" },
      { text: "土豆条入油锅炸到金黄捞出；虾下锅煎到变红壳脆", time: "5分钟", heat: "中大火" },
      { text: "留底油下豆瓣酱、干辣椒、花椒、姜蒜炒出红油", time: "1分钟", heat: "中小火" },
      { text: "虾和土豆回锅，加生抽、白糖、芹菜段大火翻炒 1 分钟", time: "1分钟", heat: "大火" },
      { text: "撒白芝麻出锅", time: "1分钟", heat: "关火" }
    ]
  },
  {
    id: "hongyou-chaoshou", name: "红油抄手", taste: "辣", time: 20, type: "主食",
    mainIngredients: ["猪肉", "抄手皮"],
    ingredients: [
      { name: "抄手皮", amount: 15, unit: "张" }, { name: "猪肉末", amount: 100, unit: "g" },
      { name: "姜", amount: 2, unit: "片" }, { name: "生抽", amount: 2, unit: "大勺" },
      { name: "辣椒油", amount: 2, unit: "大勺" }, { name: "香醋", amount: 1, unit: "大勺" },
      { name: "花椒粉", amount: 0.5, unit: "小勺" }, { name: "白糖", amount: 0.5, unit: "小勺" },
      { name: "蒜", amount: 2, unit: "瓣" }, { name: "小葱", amount: 1, unit: "根" }
    ],
    steps: [
      { text: "肉末加姜末、盐、半个蛋清和 2 大勺水，朝一个方向搅打上劲", time: "4分钟", heat: "—" },
      { text: "取一张皮放 1 小勺肉馅，对折捏紧成元宝形，依次包完", time: "8分钟", heat: "—" },
      { text: "碗里放生抽、辣椒油、香醋、花椒粉、白糖、蒜末调底味", time: "1分钟", heat: "—" },
      { text: "水开下抄手，煮到浮起再点半碗凉水，再次浮起即熟", time: "4分钟", heat: "大火" },
      { text: "连汤盛入碗中，撒葱花拌匀", time: "1分钟", heat: "关火" }
    ]
  },
  {
    id: "koushui-ji", name: "口水鸡", taste: "辣", time: 25, type: "荤菜",
    mainIngredients: ["鸡肉"],
    ingredients: [
      { name: "鸡腿", amount: 1, unit: "只（约250g）" }, { name: "姜", amount: 4, unit: "片" },
      { name: "料酒", amount: 1, unit: "大勺" }, { name: "辣椒油", amount: 3, unit: "大勺" },
      { name: "生抽", amount: 2, unit: "大勺" }, { name: "香醋", amount: 1, unit: "大勺" },
      { name: "蒜", amount: 3, unit: "瓣" }, { name: "花椒粉", amount: 0.5, unit: "小勺" },
      { name: "白糖", amount: 0.5, unit: "小勺" }, { name: "花生碎", amount: 1, unit: "大勺" },
      { name: "白芝麻", amount: 1, unit: "小勺" }
    ],
    steps: [
      { text: "鸡腿冷水下锅加姜、料酒，水开撇沫转小火煮 12 分钟", time: "14分钟", heat: "小火" },
      { text: "关火焖 5 分钟，捞出立刻泡冰水 5 分钟（皮脆肉嫩的关键）", time: "10分钟", heat: "关火" },
      { text: "辣椒油、生抽、香醋、蒜末、花椒粉、白糖调成红油汁", time: "2分钟", heat: "—" },
      { text: "鸡腿斩块码盘，浇红油汁，撒花生碎、白芝麻、葱花", time: "2分钟", heat: "—" }
    ]
  },
  {
    id: "ganguo-qianye", name: "干锅千页豆腐", taste: "辣", time: 15, type: "素菜",
    mainIngredients: ["千页豆腐", "青椒", "猪肉"],
    ingredients: [
      { name: "千页豆腐", amount: 200, unit: "g" }, { name: "五花肉", amount: 50, unit: "g" },
      { name: "青椒", amount: 1, unit: "个" }, { name: "洋葱", amount: 0.5, unit: "个" },
      { name: "郫县豆瓣酱", amount: 1, unit: "大勺" }, { name: "干辣椒", amount: 5, unit: "个" },
      { name: "蒜", amount: 3, unit: "瓣" }, { name: "生抽", amount: 1, unit: "大勺" },
      { name: "白糖", amount: 0.5, unit: "小勺" }
    ],
    steps: [
      { text: "千页豆腐切 5mm 片，洋葱切丝垫在干锅/盘底", time: "3分钟", heat: "—" },
      { text: "热油下千页豆腐煎到两面微焦起泡盛出", time: "3分钟", heat: "中火" },
      { text: "五花肉片煸炒出油，下豆瓣酱、干辣椒、蒜炒出红油", time: "2分钟", heat: "中火" },
      { text: "千页豆腐、青椒回锅，加生抽、白糖大火翻炒 2 分钟", time: "2分钟", heat: "大火" },
      { text: "盛到洋葱上，撒白芝麻即可", time: "1分钟", heat: "关火" }
    ]
  },
  {
    id: "huiguo-rou", name: "回锅肉", taste: "下饭", time: 25, type: "荤菜",
    mainIngredients: ["猪肉", "青椒"],
    ingredients: [
      { name: "五花肉", amount: 200, unit: "g" }, { name: "蒜苗", amount: 3, unit: "根" },
      { name: "青椒", amount: 1, unit: "个" }, { name: "郫县豆瓣酱", amount: 1, unit: "大勺" },
      { name: "甜面酱", amount: 0.5, unit: "大勺" }, { name: "姜", amount: 3, unit: "片" },
      { name: "料酒", amount: 1, unit: "大勺" }, { name: "生抽", amount: 1, unit: "小勺" },
      { name: "白糖", amount: 0.5, unit: "小勺" }
    ],
    steps: [
      { text: "五花肉整块冷水下锅加姜、料酒煮 15 分钟到八成熟，放凉切大薄片", time: "18分钟", heat: "中火" },
      { text: "锅烧热少油，下肉片中小火煸到边缘卷曲吐油（灯盏窝）", time: "3分钟", heat: "中小火" },
      { text: "下豆瓣酱、甜面酱炒出红亮色", time: "1分钟", heat: "小火" },
      { text: "下青椒炒断生，再下蒜苗叶、蒜苗杆，加生抽、白糖调味", time: "2分钟", heat: "大火" },
      { text: "蒜苗一塌秧立刻出锅", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "gongbao-jiding", name: "宫保鸡丁", taste: "下饭", time: 20, type: "荤菜",
    mainIngredients: ["鸡肉", "黄瓜"],
    ingredients: [
      { name: "鸡腿", amount: 1, unit: "只（约250g）" }, { name: "花生米", amount: 30, unit: "g" },
      { name: "干辣椒", amount: 8, unit: "个" }, { name: "花椒", amount: 1, unit: "小勺" },
      { name: "大葱", amount: 0.5, unit: "根" }, { name: "姜", amount: 2, unit: "片" },
      { name: "蒜", amount: 2, unit: "瓣" }, { name: "生抽", amount: 1, unit: "大勺" },
      { name: "香醋", amount: 1, unit: "大勺" }, { name: "白糖", amount: 1, unit: "大勺" },
      { name: "淀粉", amount: 1.5, unit: "小勺" }, { name: "料酒", amount: 1, unit: "大勺" }
    ],
    steps: [
      { text: "鸡腿去骨切丁，加料酒、生抽半勺、淀粉抓匀腌 10 分钟", time: "10分钟", heat: "—" },
      { text: "生抽、香醋、白糖、淀粉加 2 大勺水调成宫保汁；花生米冷油下锅炸酥", time: "3分钟", heat: "小火" },
      { text: "热油下鸡丁滑炒变色盛出", time: "2分钟", heat: "大火" },
      { text: "底油小火下花椒、干辣椒段炒香，下姜蒜葱丁爆香", time: "1分钟", heat: "小火" },
      { text: "鸡丁回锅淋宫保汁，大火收汁，下花生米翻匀出锅（荔枝口：先酸后甜）", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "fanqie-chaodan", name: "番茄炒蛋", taste: "清淡", time: 10, type: "素菜",
    mainIngredients: ["番茄", "鸡蛋"],
    ingredients: [
      { name: "番茄", amount: 2, unit: "个" }, { name: "鸡蛋", amount: 2, unit: "个" },
      { name: "白糖", amount: 1, unit: "小勺" }, { name: "盐", amount: 0.5, unit: "小勺" },
      { name: "小葱", amount: 1, unit: "根" }, { name: "食用油", amount: 2, unit: "大勺" }
    ],
    steps: [
      { text: "番茄顶部划十字，开水烫 1 分钟去皮切块；鸡蛋加少许盐打散", time: "3分钟", heat: "大火" },
      { text: "热油下蛋液，凝固即铲成大块盛出（嫩）", time: "1分钟", heat: "中大火" },
      { text: "底油下番茄块中火炒出沙、炒出汁", time: "3分钟", heat: "中火" },
      { text: "鸡蛋回锅，加糖、盐调味翻匀，撒葱花出锅", time: "1分钟", heat: "中火" }
    ]
  },
  {
    id: "kele-jichi", name: "可乐鸡翅", taste: "下饭", time: 25, type: "荤菜",
    mainIngredients: ["鸡翅"],
    ingredients: [
      { name: "鸡翅中", amount: 6, unit: "个" }, { name: "可乐", amount: 200, unit: "ml" },
      { name: "生抽", amount: 1, unit: "大勺" }, { name: "老抽", amount: 0.5, unit: "小勺" },
      { name: "姜", amount: 3, unit: "片" }, { name: "料酒", amount: 1, unit: "大勺" },
      { name: "白芝麻", amount: 1, unit: "小勺" }
    ],
    steps: [
      { text: "鸡翅两面各划两刀，冷水下锅加料酒焯水洗净", time: "5分钟", heat: "大火" },
      { text: "擦干水分，热油下锅煎到两面金黄", time: "4分钟", heat: "中火" },
      { text: "加姜片、生抽、老抽，倒入可乐没过鸡翅", time: "1分钟", heat: "大火" },
      { text: "中小火加盖煮 12 分钟", time: "12分钟", heat: "中小火" },
      { text: "开盖大火收汁到黏亮，撒白芝麻出锅（收汁别走开，易糊）", time: "3分钟", heat: "大火" }
    ]
  },
  {
    id: "qingjiao-rousi", name: "青椒肉丝", taste: "下饭", time: 15, type: "荤菜",
    mainIngredients: ["猪肉", "青椒"],
    ingredients: [
      { name: "猪里脊", amount: 150, unit: "g" }, { name: "青椒", amount: 2, unit: "个" },
      { name: "蒜", amount: 2, unit: "瓣" }, { name: "生抽", amount: 1, unit: "大勺" },
      { name: "料酒", amount: 1, unit: "小勺" }, { name: "淀粉", amount: 1, unit: "小勺" },
      { name: "蚝油", amount: 1, unit: "小勺" }
    ],
    steps: [
      { text: "里脊切丝，加料酒、生抽半勺、淀粉和 1 小勺油抓匀腌 10 分钟", time: "10分钟", heat: "—" },
      { text: "青椒切丝，蒜切末", time: "2分钟", heat: "—" },
      { text: "热油下肉丝大火滑散，变色盛出", time: "1分钟", heat: "大火" },
      { text: "底油下蒜末、青椒丝炒到断生发亮", time: "2分钟", heat: "大火" },
      { text: "肉丝回锅，加生抽、蚝油快速翻匀出锅", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "suanrong-xilanhua", name: "蒜蓉西兰花", taste: "清淡", time: 10, type: "素菜",
    mainIngredients: ["西兰花"],
    ingredients: [
      { name: "西兰花", amount: 200, unit: "g" }, { name: "蒜", amount: 4, unit: "瓣" },
      { name: "盐", amount: 0.5, unit: "小勺" }, { name: "蚝油", amount: 1, unit: "小勺" },
      { name: "食用油", amount: 1, unit: "大勺" }
    ],
    steps: [
      { text: "西兰花掰小朵，盐水泡 5 分钟洗净；蒜切末", time: "6分钟", heat: "—" },
      { text: "开水加盐和几滴油，下西兰花焯 1 分钟捞出（保持翠绿）", time: "1分钟", heat: "大火" },
      { text: "热油下蒜末小火爆香，别炒黄", time: "1分钟", heat: "小火" },
      { text: "下西兰花、蚝油大火快炒 1 分钟出锅", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "shousi-baocai", name: "手撕包菜", taste: "下饭", time: 10, type: "素菜",
    mainIngredients: ["包菜"],
    ingredients: [
      { name: "包菜", amount: 250, unit: "g" }, { name: "干辣椒", amount: 4, unit: "个" },
      { name: "蒜", amount: 3, unit: "瓣" }, { name: "生抽", amount: 1, unit: "大勺" },
      { name: "香醋", amount: 1, unit: "小勺" }, { name: "白糖", amount: 0.5, unit: "小勺" },
      { name: "五花肉", amount: 30, unit: "g（可选，增香）" }
    ],
    steps: [
      { text: "包菜手撕成片，洗净后彻底沥干（水多不出锅气）", time: "3分钟", heat: "—" },
      { text: "热油下五花肉片煸出油，下干辣椒、蒜末爆香", time: "2分钟", heat: "中火" },
      { text: "下包菜大火快炒到边缘微焦、叶片塌软", time: "2分钟", heat: "大火" },
      { text: "沿锅边淋生抽、香醋，加白糖翻匀立刻出锅", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "baizhuo-shengcai", name: "白灼生菜", taste: "清淡", time: 8, type: "素菜",
    mainIngredients: ["生菜"],
    ingredients: [
      { name: "生菜", amount: 200, unit: "g" }, { name: "蒜", amount: 3, unit: "瓣" },
      { name: "生抽", amount: 1.5, unit: "大勺" }, { name: "蚝油", amount: 1, unit: "小勺" },
      { name: "白糖", amount: 0.5, unit: "小勺" }, { name: "食用油", amount: 1, unit: "大勺" }
    ],
    steps: [
      { text: "生菜洗净掰开，蒜切末", time: "2分钟", heat: "—" },
      { text: "开水加盐和油，下生菜烫 30 秒立刻捞出摆盘（久了发黄）", time: "1分钟", heat: "大火" },
      { text: "生抽、蚝油、白糖加 2 大勺水调成汁，浇在生菜上，撒蒜末", time: "1分钟", heat: "—" },
      { text: "烧一勺热油浇在蒜末上激香即可", time: "1分钟", heat: "大火" }
    ]
  },
  {
    id: "zicai-danhua-tang", name: "紫菜蛋花汤", taste: "清淡", time: 10, type: "汤",
    mainIngredients: ["紫菜", "鸡蛋"],
    ingredients: [
      { name: "紫菜", amount: 5, unit: "g" }, { name: "鸡蛋", amount: 1, unit: "个" },
      { name: "虾皮", amount: 1, unit: "小勺" }, { name: "香油", amount: 0.5, unit: "小勺" },
      { name: "盐", amount: 0.5, unit: "小勺" }, { name: "小葱", amount: 1, unit: "根" }
    ],
    steps: [
      { text: "紫菜撕小片温水泡开洗净，鸡蛋打散", time: "3分钟", heat: "—" },
      { text: "锅中 500ml 水烧开，下紫菜、虾皮煮 1 分钟", time: "2分钟", heat: "大火" },
      { text: "转小火，蛋液细细淋入锅中成蛋花，加盐调味", time: "1分钟", heat: "小火" },
      { text: "关火滴香油，撒葱花出锅", time: "1分钟", heat: "关火" }
    ]
  }
];

// 冰箱常见食材（勾选区）
const FRIDGE_ITEMS = ["猪肉", "鸡肉", "鸡翅", "排骨", "猪蹄", "牛肉", "肥牛卷", "虾", "鸡蛋", "豆腐", "千页豆腐", "茄子", "土豆", "青椒", "番茄", "西兰花", "包菜", "生菜", "豆芽", "金针菇", "黄瓜", "紫菜", "抄手皮"];

