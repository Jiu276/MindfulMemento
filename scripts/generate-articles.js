const fs = require('fs');
const path = require('path');

const articles = [
  {
    file: 'article-summer-linen.html',
    category: '时尚穿搭',
    readTime: '8 分钟阅读',
    title: '夏日亚麻穿搭全指南：透气、优雅又上镜',
    subtitle: '当气温升高，选对面料比选对款式更重要。亚麻的透气结构与柔和褶皱，是打造清爽露出感的夏日首选。',
    author: '林晚晴',
    authorTitle: '时尚撰稿人',
    authorImg: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face',
    featured: { src: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&h=600&fit=crop', alt: '天然亚麻面料特写' },
    sidebarTitle: '夏日亚麻清单',
    takeaways: ['优先选择高支亚麻或麻棉混纺', '接受自然褶皱，避免过度熨烫', '浅色系反光更少、更凉快', '搭配草编包与凉鞋完成度假感', '外出前喷少量清水可暂时抚平纹路'],
    images: [
      { src: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1000&h=560&fit=crop', alt: '亚麻衬衫与阔腿裤的夏日街拍', caption: '亚麻衬衫搭配阔腿裤，走动时面料会自然透气，适合高温日行。' },
      { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&h=560&fit=crop', alt: '海边日落与亚麻长裙', caption: '日落时分，亚麻长裙在暖光下呈现柔和质感，是度假露出造型的经典选择。' },
      { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&h=560&fit=crop', alt: '时尚博主身穿亚麻套装', caption: '成套亚麻能统一色调与肌理，上镜时轮廓干净，适合旅行打卡。' },
    ],
    body: `
<p class="lead">亚麻来自亚麻植物的韧皮纤维，吸湿排汗、导热快，是炎热气候里少数真正「站在你这边」的天然面料。相比密实的化纤，一件剪裁合身的亚麻衬衫会在行走间形成微小空气层，让皮肤保持干爽。本文从面料识别、配色、场合搭配到洗护，帮你建立一套可复制的夏日亚麻体系。</p>
<h2>为什么亚麻适合「露出感」夏日造型</h2>
<p>露出美学并不等于少穿，而是通过肩颈、手臂与脚踝等线条的适度呈现，配合轻薄面料营造轻盈感。亚麻的哑光表面与不规则褶皱，能弱化身体轮廓的生硬感，让造型看起来更松弛、更高级。选择略宽松的版型时，微风会穿过织纹，体感温度往往比穿紧身纯棉低上一截。</p>
<h2>如何挑选不易刺肤的亚麻单品</h2>
<p>市售亚麻按支数与混纺比例差异很大。新手建议从<strong>麻棉混纺（55% 亚麻左右）</strong>入手，兼顾挺括与柔软；若追求度假飘逸，可选更高亚麻含量，但首次穿着前建议轻度柔顺处理。看标签时留意「预缩」「水洗」字样，成衣稳定性更好。颜色上，本白、燕麦、雾蓝与鼠尾草绿最衬肤色，也最不吸热。</p>
{{IMG:0}}
<h2>三套可直接复制的搭配公式</h2>
<ul>
<li><strong>城市通勤：</strong>雾蓝亚麻衬衫 + 米色九分直筒裤 + 乐福鞋，袖口挽至小臂，露出腕部手表或细手链。</li>
<li><strong>周末约会：</strong>亚麻吊带连衣裙外搭同色系开衫，肩带宽度至少 1.5cm，避免勒痕且更得体。</li>
<li><strong>海边午后：</strong>亚麻短裤 + 宽松罩衫（内里比基尼或连体泳装），下水前解开罩衫纽扣即可切换状态。</li>
</ul>
{{IMG:1}}
<h2>洗护与收纳：让亚麻穿得更久</h2>
<p>冷水轻柔机洗、阴干、低温蒸汽整形是黄金三步骤。切勿高温烘干，否则纤维变脆。收纳时卷起而非悬挂重衣压迫，可减少肩部变形。若需拍摄穿搭照，出门前 10 分钟用挂烫机「扫」一遍领口与门襟即可，保留适度褶皱反而更真实。</p>
{{IMG:2}}
<h2>结语</h2>
<p>亚麻教会我们的，是在高温里依然保持体面与呼吸感。把露出理解为「展示健康、自信的生活状态」，而不是堆砌裸露面积，你的夏日衣橱会清爽很多。下一季若想升级，可尝试亚麻与丝混纺的晚装面料，在晚宴场合延续同样的透气逻辑。</p>`,
  },
  {
    file: 'article-off-shoulder-dress.html',
    category: '时尚穿搭',
    readTime: '9 分钟阅读',
    title: '露肩连衣裙怎么选？版型、面料与场合完整攻略',
    subtitle: '一字肩、斜肩与挖肩各有气质差异。选对结构，肩部线条可以成为全身最优雅的记忆点。',
    author: '周予安',
    authorTitle: '造型顾问',
    authorImg: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
    featured: { src: 'https://images.unsplash.com/photo-1595777457583-95e059ef5811?w=1200&h=600&fit=crop', alt: '白色露肩连衣裙在花园中' },
    sidebarTitle: '露肩裙选购要点',
    takeaways: ['肩带宽度与防滑胶条决定舒适度', '锁骨宽的人适合斜肩而非一字肩', '挺括府绸适合典礼，针织罗纹适合日常', '内搭无肩带内衣前先试穿抬手动作', '深色比浅色更显瘦肩轮廓'],
    images: [
      { src: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1000&h=560&fit=crop', alt: '红色露肩礼服特写', caption: '挺括面料的一字肩礼服适合典礼，肩线水平能强化仪式感。' },
      { src: 'https://images.unsplash.com/photo-1572804013309-59a23b99c04e?w=1000&h=560&fit=crop', alt: '街拍中的斜肩针织裙', caption: '斜肩设计打破对称，日常街拍更具动感，适合锁骨线条明显的人。' },
      { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&h=560&fit=crop', alt: '模特展示挖肩连衣裙', caption: '挖肩保留前胸覆盖，后背适度裸露，是职场转约会的高性价比款式。' },
      { src: 'https://images.unsplash.com/photo-1485968579580-0386faed8f1d?w=1000&h=560&fit=crop', alt: '配饰与露肩裙细节', caption: '锁骨链与耳饰能引导视线停留在肩颈三角区，避免注意力失衡。' },
    ],
    body: `
<p class="lead">露肩连衣裙是衣橱里最具「仪式感默认值」的单品之一：穿上即可抬高露肤比例，却仍可通过裙摆长度与面料克重控制得体程度。问题往往不在「敢不敢穿」，而在肩型、内衣结构与场合是否匹配。下面按结构分类说明。</p>
<h2>一字肩：对称、正式、对肩型要求高</h2>
<p>一字肩将两侧锁骨同时呈现，适合肩线较平、锁骨明显的人。若溜肩明显，务必选择内侧带<strong>防滑硅胶条</strong>或可拆卸细肩带的款式。典礼、年会可选府绸、缎面；日常建议针织罗纹，弹性更大。抬手、举杯等动作务必在试衣间预演，避免领口滑落尴尬。</p>
{{IMG:0}}
<h2>斜肩：不对称动感，最友好的入门款</h2>
<p>只露一侧肩膀的斜肩裙，能在视觉上打破「宽肩」印象，也更适合首次尝试露出风格的人。搭配单侧夸张耳环，可强化记忆点。面料上，莫代尔与细针织贴身但不紧绷，是春夏街头最常见组合。</p>
{{IMG:1}}
<h2>挖肩与挂脖：控制裸露面积的聪明选择</h2>
<p>挖肩保留前胸与后颈结构，仅让肩部与上臂线条透气，适合需要「微露出」的办公室聚餐或客户晚宴。挂脖则把视觉重心纵向拉长，对小个子更友好，但需注意后颈防晒。</p>
{{IMG:2}}
<h2>内衣与体态：决定成败的细节</h2>
<p>无肩带内衣要选带宽侧比、下围贴合的款；浅色裙配肤色内衣，深色裙可配黑色无痕。体态上，含胸会压缩锁骨空间——保持肩胛骨轻微后收，肩线自然打开，比任何首饰都管用。</p>
{{IMG:3}}
<h2>结语</h2>
<p>露肩裙的核心是「肩线即首饰」。当你能解释自己为何选择某种结构、何种面料，露出就从冒险变成风格语言。</p>`,
  },
  {
    file: 'article-beach-swimwear.html',
    category: '海边度假',
    readTime: '10 分钟阅读',
    title: '海边比基尼与罩衫搭配：从沙滩到酒吧的完整造型',
    subtitle: '泳装是画布，罩衫、纱裙与配饰是笔触。一套能走全天的层次，才配得上真正的度假露出美学。',
    author: '陈沐晴',
    authorTitle: '度假造型师',
    authorImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face',
    featured: { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=600&fit=crop', alt: '热带海滩与碧海蓝天' },
    sidebarTitle: '沙滩一日清单',
    takeaways: ['UPF 罩衫比涂抹防晒更省心', '比基尼上衣尺码以湿地为准', '草编包选深内衬防沙', '金属配饰选钛钢防海水腐蚀', '黄昏换凉鞋与长裙去酒吧'],
    images: [
      { src: 'https://images.unsplash.com/photo-1533038590840-1cde6e634a83?w=1000&h=560&fit=crop', alt: '彩色比基尼与草帽', caption: '高饱和比基尼适合纯色背景海滩，草帽提供面部阴影，是经典度假露出构图。' },
      { src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1000&h=560&fit=crop', alt: '白色纱质罩衫覆盖泳装', caption: '轻薄纱罩在强紫外线下多一层物理防晒，走向酒吧时也不必匆忙换装。' },
      { src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1000&h=560&fit=crop', alt: '海边栈道与长裙', caption: '长款开衩罩裙在移动中露出腿部线条，比静止站立更上镜。' },
      { src: 'https://images.unsplash.com/photo-1473496167894-89886b7f898c?w=1000&h=560&fit=crop', alt: '日落时分的沙滩剪影', caption: '日落侧逆光适合拍轮廓，泳装外加针织罩衫可丰富剪影层次。' },
    ],
    body: `
<p class="lead">海边是露出站最自然的舞台：阳光、水面反光与大面积皮肤暴露都被环境合理化。但若只准备泳装而不规划「上岸后的 8 小时」，照片与体验都会断层。本文按时间线梳理比基尼、连体衣、罩衫与鞋履的组合逻辑。</p>
<h2>上午沙滩：比基尼 + 防晒罩衫的双层结构</h2>
<p>选择分体比基尼时，上衣以湿地贴合为准——在淋浴间打湿后试穿最可靠。下装高腰款能拉长比例并修饰小腹；若参与排球等运动，可选系带款便于调整。外搭首选<strong>UPF50+ 长袖罩衫</strong>，比反复补涂防晒更均匀。颜色上，热带印花适合拍照，纯色更易在后期搭配配饰。</p>
{{IMG:0}}
<h2>午后泳池边：连体泳装 + 开衩罩裙</h2>
<p>连体泳装在 2025 年回归高剪裁设计，侧腰镂空与深 V 是低调露出方案。外搭开衩亚麻或雪纺罩裙，坐下时裙摆自然分开，行走时若隐若现。鞋履切换为防水凉拖，草编包内分层：湿区放泳镜，干区放手机与补妆。</p>
{{IMG:1}}
<h2>黄昏至酒吧：增加质感与长度</h2>
<p>夕阳后气温下降，把纱质罩衫换成针织或棉质长裙，同色系比基尼仅作为内搭层次。金属配饰换钛钢或镀金，避免海水腐蚀。一双绑带凉鞋 + 唇色提亮，即可从沙滩无缝过渡到海边酒吧，无需回酒店大换装。</p>
{{IMG:2}}
<h2>安全与礼仪</h2>
<p>尊重当地对海滩着装的规定；私人度假村亦需确认摄影政策。露出在度假语境里是自信表达，但始终建议携带轻薄披肩，进入市区餐厅时随手披上。</p>
{{IMG:3}}
<h2>结语</h2>
<p>最好的海边造型，是让你忘记自己在「打扮」，却能在每段光线里留下好照片。比基尼与罩衫的层次，正是为此而生。</p>`,
  },
  {
    file: 'article-office-style.html',
    category: '职场造型',
    readTime: '7 分钟阅读',
    title: '职场「微露出」通勤术：干练与女性魅力的平衡',
    subtitle: '锁骨、腕部与小腿的精准展示，比大面积裸露更适合办公室——这是属于职场人的克制露出美学。',
    author: '唐诗涵',
    authorTitle: '职场形象顾问',
    authorImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=50&h=50&fit=crop&crop=face',
    featured: { src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=1200&h=600&fit=crop', alt: '职场女性微笑肖像' },
    sidebarTitle: '通勤微露出守则',
    takeaways: ['锁骨区露出面积不超过三指宽', '裙长建议及膝或过膝开衩', '透明材质需完整内搭', '鞋跟高度与裤长比例协调', '外套在场时内搭可略大胆'],
    images: [
      { src: 'https://images.unsplash.com/photo-1581044775660-93fb03c8d241?w=1000&h=560&fit=crop', alt: '西装外套与丝质吊带内搭', caption: '西装在场时，内搭丝质吊带仅露出领口三角区，进会议室扣上外套即恢复正式。' },
      { src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&h=560&fit=crop', alt: '九分铅笔裙与高跟鞋', caption: '九分铅笔裙搭配尖头高跟，小腿线条是职场最安全的「露出」窗口。' },
      { src: 'https://images.unsplash.com/photo-1551488831-00b0f66687a9?w=1000&h=560&fit=crop', alt: '女性身着职业套装', caption: '挺括套装配 V 领针织内搭，比直接低胸更符合多数公司着装规范。' },
    ],
    body: `
<p class="lead">职场不是时尚的禁区，而是需要更精确尺度的舞台。「微露出」指的是在锁骨、前臂、脚踝等区域建立视觉焦点，同时保持躯干与腿部的专业覆盖。掌握这套语言，你无需牺牲亲和力也能维持权威感。</p>
<h2>锁骨区：三指法则</h2>
<p>V 领深度建议不超过锁骨下三指宽度；船领与方领适合胸型饱满者，避免过度挤压。真丝、高支棉与细针织是安全面料；亮片与深镂空留到行业晚宴。空调房内准备薄款西装或披肩，既是礼仪也是健康需要。</p>
{{IMG:0}}
<h2>腕部与手臂：被低估的露出窗口</h2>
<p>卷袖至小臂中上部，配合腕表或细手镯，能在握手、演示时传递细节品味。无袖连衣裙若公司允许，外搭始终准备一件结构感夹克。</p>
{{IMG:1}}
<h2>腿部：开衩与九分裤的比例游戏</h2>
<p>过膝铅笔裙侧开衩不宜高于膝上 8 厘米；走动时步伐控制比款式更重要。阔腿裤九分长度配尖头鞋，脚背露出可拉长全身比例，又避免短裙带来的坐姿顾虑。</p>
{{IMG:2}}
<h2>行业差异速查</h2>
<p>金融、法律倾向保守；创意、公关可适度提高露肤比例。不确定时，观察直属上级在客户会议中的着装上限，比任何潮流文章都准确。</p>
<h2>结语</h2>
<p>职场微露出的最高境界，是同事只记得你「很有精神」，却说不清你今天露了哪里——因为那只是比例与气场的自然结果。</p>`,
  },
  {
    file: 'article-wide-leg-pants.html',
    category: '时尚穿搭',
    readTime: '8 分钟阅读',
    title: '高腰阔腿裤显瘦法则：比例、上衣与鞋履的黄金组合',
    subtitle: '阔腿裤不是高个子的专利。腰线位置与上衣长度才是决定腿长与露出气质的关键变量。',
    author: '林晚晴',
    authorTitle: '时尚撰稿人',
    authorImg: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face',
    featured: { src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&h=600&fit=crop', alt: '模特身穿高腰阔腿裤走秀' },
    sidebarTitle: '阔腿裤比例口诀',
    takeaways: ['腰线在肚脐以上 2cm 最显腿长', '上衣塞角或短款露腰 2-3cm', '裤脚微拖地配高跟', '竖条纹比横条纹更友好', '深色裤+浅色上装经典显瘦'],
    images: [
      { src: 'https://images.unsplash.com/photo-1487229436967-96605afda6e8?w=1000&h=560&fit=crop', alt: '街头阔腿裤与短上衣', caption: '短款针织上衣配高腰阔腿裤，腰腹短暂露出，是街拍最常见的比例公式。' },
      { src: 'https://images.unsplash.com/photo-1515372039744-b8f02203b71a?w=1000&h=560&fit=crop', alt: '白色阔腿裤套装', caption: '同色系套装减少视觉断层，适合想要干净、高级露出感的日子。' },
      { src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&h=560&fit=crop', alt: '海边度假阔腿裤造型', caption: '度假场景可选轻薄亚麻阔腿裤，走动时裤腿飘动，露出脚踝与凉鞋。' },
    ],
    body: `
<p class="lead">高腰阔腿裤在镜头里自带风，在现实中却常因比例不对显得邋遢或矮胖。问题通常不在裤型本身，而在腰线、上衣长度与鞋跟高度的三角关系。本文用可测量的方式拆解这套关系。</p>
<h2>腰线：决定腿长的第一刀</h2>
<p>自然腰线在肚脐附近；阔腿裤的裤腰应卡在肚脐以上 1–2 厘米，才能形成「胸下全是腿」的视觉效果。低腰阔腿裤仅适合明确追求 Y2K 复古的人群。裤腰过紧会在坐下时挤出赘肉，选择带隐形钩扣与局部弹性的腰头更舒适。</p>
{{IMG:0}}
<h2>上衣长度：塞角、短打与露腰的尺度</h2>
<p>最安全的是<strong>前塞后放</strong>：正面塞进裤腰 5 厘米，背面盖住臀线。想增加露出感，可选衣长至肋骨下的短款针织，露出 2–3 厘米腰腹，外搭长款外套即可随时切换。oversize 衬衫全塞会显臃肿，半塞或打结更利落。</p>
{{IMG:1}}
<h2>鞋履：裤脚与地面的距离</h2>
<p>裤脚微触鞋面（穿高跟鞋时）或露出脚背（穿平底穆勒鞋时）各有一种风格。小个子避免裤脚堆积过多布料；可改短 1–2 厘米或选 7 分长度配裸色高跟。</p>
{{IMG:2}}
<h2>面料与图案</h2>
<p>垂坠好的醋酸、三醋酸与重磅针织最显瘦；硬挺牛仔需搭配修身上衣平衡体积。竖向肌理与深色系收缩视觉；大面积横条纹需谨慎。</p>
<h2>结语</h2>
<p>阔腿裤的露出，是走路时裤腿与脚踝之间的那段空气。把比例调对，你收获的是气场而非负担。</p>`,
  },
  {
    file: 'article-slip-dress-layering.html',
    category: '生活方式',
    readTime: '9 分钟阅读',
    title: '吊带连衣裙四季叠穿：从内搭到外披的层次美学',
    subtitle: '一件吊带裙可以是睡衣、内搭、礼服或外套下的秘密层次——关键在于你会不会叠穿。',
    author: '周予安',
    authorTitle: '造型顾问',
    authorImg: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
    featured: { src: 'https://images.unsplash.com/photo-1496747611176-843222e1e14c?w=1200&h=600&fit=crop', alt: '红色吊带连衣裙特写' },
    sidebarTitle: '吊带裙叠穿公式',
    takeaways: ['春秋：针织开衫+同色系吊带裙', '夏日：单穿+防晒开衫', '冬日：高领打底+丝绒吊带裙+大衣', '真丝裙配牛仔外套平衡正式感', '细肩带款务必检查内衣肩带'],
    images: [
      { src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&h=560&fit=crop', alt: '吊带裙外搭牛仔夹克', caption: '真丝或缎面吊带裙配牛仔夹克，材质冲突制造日常露出风格的松弛感。' },
      { src: 'https://images.unsplash.com/photo-1551028714-02167f2590c5?w=1000&h=560&fit=crop', alt: '冬季高领打底叠穿吊带裙', caption: '高领针织打底露出吊带肩带，是冬季少数仍能保持肩颈线条的叠穿方式。' },
      { src: 'https://images.unsplash.com/photo-1515372039744-b8f02203b71a?w=1000&h=560&fit=crop', alt: '白色吊带裙与草帽', caption: '夏日单穿时，宽檐草帽与凉鞋完成度假露出造型，注意肩带防晒。' },
      { src: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=1000&h=560&fit=crop', alt: '晚宴丝绒吊带长裙', caption: '丝绒吊带长裙在晚宴灯光下呈现深度质感，外披西装即可应对正式场合。' },
    ],
    body: `
<p class="lead">吊带连衣裙是衣橱里的「变量 x」：单独穿是夏日露出主角；叠穿时是春秋冬的秘密层次。许多人误以为它季节性强，实则只要建立面料与长度的配对表，一件吊带裙可以覆盖全年。</p>
<h2>夏季：单穿与物理防晒外披</h2>
<p>细肩带真丝裙适合晚餐；棉质斜裁款适合日行。外披首选亚麻或棉质衬衫，敞开穿并系下摆，形成纵向线条。spf 喷雾与披肩在强烈日照下仍是必需品。</p>
{{IMG:0}}
<h2>春秋：针织与西装的博弈</h2>
<p>薄款针织开衫同色叠穿，肩带若隐若现，是温柔的微露出。想更干练，用结构化西装外套，下摆露出裙长 5–8 厘米，配乐福鞋或短靴。格纹衬衫系腰可增加休闲层。</p>
{{IMG:1}}
<h2>冬季：高领打底 + 丝绒 + 大衣</h2>
<p>在吊带裙内穿高领针织衫，仅肩带与上胸露出，形成复古层次。丝绒或厚缎吊带裙外搭羊毛大衣，进入室内脱掉大衣仍完整。裤袜选哑光深色系，避免反光破坏线条。</p>
{{IMG:2}}
<h2>内衣与裙长</h2>
<p>可调节细肩带内衣是必备；裙长及踝时鞋履尽量简洁。坐姿注意裙摆收拢，缎面材质尤其容易显褶皱，可随身携带迷你蒸汽刷。</p>
{{IMG:3}}
<h2>结语</h2>
<p>吊带裙的露出从不依赖季节，而依赖你是否愿意用层次讲故事。从今天起把它当作「可叠加的底色」，而非一次性单品。</p>`,
  },
];

function figure(img, i) {
  return `
                            <figure class="article-figure">
                                <img src="${img.src}" alt="${img.alt}" loading="lazy">
                                <figcaption>${img.caption}</figcaption>
                            </figure>`;
}

function embedImages(body, images) {
  return body.replace(/\{\{IMG:(\d+)\}\}/g, (_, n) => figure(images[Number(n)] || images[0]));
}

function render(a) {
  const bodyHtml = embedImages(a.body.trim(), a.images);
  const takeaways = a.takeaways.map((t) => `<li>${t}</li>`).join('\n');
  const imageCount = 1 + a.images.length;

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${a.title} | 露尚生活</title>
    <meta name="description" content="${a.subtitle}">
    <link rel="stylesheet" href="styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="nav-container">
                <div class="nav-logo">
                    <a href="index.html"><img src="assets/logo.svg" alt="露尚生活" class="logo"></a>
                </div>
                <ul class="nav-menu">
                    <li><a href="index.html" class="nav-link">首页</a></li>
                    <li><a href="index.html#blog" class="nav-link active">文章</a></li>
                    <li><a href="about.html" class="nav-link">关于</a></li>
                    <li><a href="contact.html" class="nav-link">联系</a></li>
                </ul>
                <div class="nav-toggle"><span></span><span></span><span></span></div>
            </div>
        </nav>
    </header>

    <main>
        <article class="article-detail">
            <section class="article-hero">
                <div class="container">
                    <div class="breadcrumb">
                        <a href="index.html">首页</a>
                        <i class="fas fa-chevron-right"></i>
                        <a href="index.html#blog">文章</a>
                        <i class="fas fa-chevron-right"></i>
                        <span>${a.category}</span>
                    </div>
                    <div class="article-header">
                        <div class="article-meta">
                            <span class="article-category">${a.category}</span>
                            <span class="article-read-time">${a.readTime}</span>
                        </div>
                        <h1 class="article-title">${a.title}</h1>
                        <p class="article-subtitle">${a.subtitle}</p>
                        <div class="article-author">
                            <img src="${a.authorImg}" alt="${a.author}">
                            <div class="author-info">
                                <span class="author-name">${a.author}</span>
                                <span class="author-title">${a.authorTitle}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="article-image">
                <div class="container">
                    <img src="${a.featured.src}" alt="${a.featured.alt}" class="featured-image">
                </div>
            </section>

            <section class="article-content">
                <div class="container">
                    <div class="content-wrapper">
                        <div class="article-body">
                            ${bodyHtml}
                        </div>
                        <aside class="article-sidebar">
                            <div class="sidebar-widget">
                                <h3>${a.sidebarTitle}</h3>
                                <ul class="takeaways-list">
                                    ${takeaways}
                                </ul>
                            </div>
                            <div class="sidebar-widget">
                                <h3>本文图集</h3>
                                <p style="font-size: 0.95rem; color: #555;">共 ${imageCount} 张配图，均与「${a.category}」主题相关。</p>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </article>
    </main>

    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3>露尚生活</h3>
                    <p>专注时尚穿搭与生活方式的图文平台。</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2025 露尚生活. 保留所有权利。</p>
            </div>
        </div>
    </footer>
    <script src="script.js"></script>
</body>
</html>`;
}

const root = path.join(__dirname, '..');
articles.forEach((a) => {
  const html = render(a);
  fs.writeFileSync(path.join(root, a.file), html, 'utf8');
  const count = 1 + a.images.length;
  console.log(`✓ ${a.file} (${count} images)`);
});
