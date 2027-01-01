/* Condensed structural diagrams. Each line is drawn as a connected graph. 
   =O denotes an upper double bond, _X a lower substituent, ~ a horizontal double bond.
   1, 2 and 3 assign explanatory regions. ! marks the bond under discussion. */
(()=>{
'use strict';
const registry={},byUnit={},steps={},byTerm={};
function add(id,units,title,terms,routes,labels,structures,keys,notes,caption,source){
 const entry={id,title,terms:terms.split(' '),labels,structures,keys,notes,caption,source,units:units.split(' ')};
 registry[id]=entry;
 for(const u of entry.units)(byUnit[u]??=[]).push(entry);
 for(const s of routes.split(' ').filter(Boolean))steps[s]=entry;
 for(const name of entry.terms)if(name.length>1)byTerm[name]??=entry;
}
add('peptide','b1 mc2','肽键是怎样形成的？','肽键 肽键形成 α-羧基 α-氨基 甘氨酸 丙氨酸 二肽 酰胺键 peptide','',
 ['甘氨酸 ＋ 丙氨酸','形式上脱去 H₂O','甘氨酰丙氨酸（Gly–Ala）'],
 ['H₂N CH₂ 1C=O 1OH + 2H₂N CH_CH₃ COOH','H₂N CH₂ 1C=O !2NH CH_CH₃ COOH'],
 ['α-羧基','α-氨基','新生肽键'],
 ['先找甘氨酸的羧基。羧基中与氧形成双键的碳叫羰基碳，它是新键的碳端。按净反应记账，羧基少了一个 —OH。','再看丙氨酸的氨基。提供氮原子的是连在 α 碳上的 —NH₂。成键后它成为 —NH—，旁边的甲基原样保留。','紫色线连接羰基碳和氨基氮。新形成的 C—N 键就是肽键。左边保留甘氨酸的游离氨基，右边保留丙氨酸的游离羧基，所以从 N 端读作 Gly–Ala。'],
 '为看清原子去向，图中用中性简式表示净反应。核糖体使用已连接到 tRNA 的底物。','peptide')
add('ribosome','n11 mc31','核糖体怎样接长肽链？','肽酰转移 肽键 肽酰tRNA 氨酰tRNA 核糖体 肽链延伸','87.2',
 ['P 位肽酰 tRNA ＋ A 位氨酰 tRNA','肽酰基转移','延长的肽链留在 A 位 tRNA 上'],
 ['R¹ 1C=O 1O Tᴾ + 2H₂N CH_R² C=O O Tᴬ','R¹ 1C=O !2NH CH_R² C=O O Tᴬ + HO Tᴾ'],
 ['P 位酯键','A 位氨基','肽链转移'],
 ['P 位 tRNA 通过酯键牵着原肽链的羧基端。这个酯的羰基碳是接受进攻的位置，原先连着它的 tRNA 随后释放。','A 位新氨基酸的 α-氨基提供氮。氮进攻 P 位酯键的羰基碳，于是新氨基酸接到了原肽链的 C 端。','沿紫色的 C—N 键往右看，产物仍与 A 位 tRNA 相连。离开的是脱酰的 P 位 tRNA。成肽这一步没有直接脱下一分子水。'],
 'Tᴾ、Tᴬ 代表两个位置的 tRNA，R¹ 表示原肽链的其余部分，R² 是新氨基酸的侧链。','translation')
add('disulfide','b1','两个巯基怎样连成二硫键？','二硫键 半胱氨酸 巯基 胱氨酸 S—S disulfide','74.0 74.1',
 ['两个半胱氨酸残基','氧化 · 失去 2H⁺ 和 2e⁻','两个侧链发生共价交联'],
 ['R¹ CH₂ 1SH + 2HS CH₂ R²','R¹ CH₂ 1S !2S CH₂ R²'],
 ['左侧巯基','右侧巯基','二硫键'],
 ['看左边的 —CH₂—SH。巯基中的硫位于半胱氨酸侧链末端，所以成键不需要切断肽链主链。','第二个硫可来自同一条肽链，也可来自另一条肽链。只有两个巯基在空间上靠近，才有机会形成这条交联。','两枚硫原子氧化后直接相连。还原时，S—S 键断开，重新出现两个 —SH。形成二硫键能限制肽链的相对运动。'],
 'R¹、R² 代表侧链所连的蛋白质其余部分。读反方向可理解二硫键的还原。','protein')
add('phosphorylation','mb1 tb25','丝氨酸侧链怎样被磷酸化？','丝氨酸 磷酸化 蛋白激酶 羟基 蛋白磷酸化 苏氨酸 酪氨酸','',
 ['蛋白质中的丝氨酸残基','蛋白激酶 · ATP → ADP','磷酸丝氨酸残基'],
 ['R CH₂ 1OH + ADP 2Pᵧ','R CH₂ 1O !2PO₃²⁻ + ADP'],
 ['侧链羟基','末端磷酸','磷酸酯键'],
 ['先找到侧链的 —CH₂OH。羟基上的氧留在蛋白质上，磷酸化时它与磷相连。苏氨酸和酪氨酸也有可被磷酸化的羟基。','ATP 把最外侧的 γ 磷酸基转给受体，自己变成 ADP。图中用 Pγ 表示这一个磷酸基。','产物中的 O—P 键构成磷酸酯连接。新引入的负电荷能改变蛋白质的构象或结合能力，具体效应取决于位点。'],
 'R 代表丝氨酸侧链所连的肽链部分。只画基团转移，省略质子和镁离子。','kinase')
add('acetylation','tb20 tc20','组蛋白赖氨酸怎样被乙酰化？','赖氨酸 乙酰化 ε-氨基 组蛋白乙酰化 染色质','88.0 88.1',
 ['赖氨酸侧链 ＋ 乙酰辅酶 A','乙酰基转移','乙酰赖氨酸 ＋ 辅酶 A'],
 ['R (CH₂)₄ 1NH₂ + 2CH₃ 2C=O S CoA','R (CH₂)₄ 1NH !2C=O 2CH₃ + HS CoA'],
 ['ε-氨基','乙酰基','酰胺键'],
 ['沿着赖氨酸侧链数过四个 —CH₂—，末端就是 ε-氨基。生理 pH 下它通常带正电，图中画出参与反应的去质子化形式。','乙酰辅酶 A 用硫酯键携带乙酰基。转移时，整个 CH₃CO— 连接到赖氨酸侧链的氮上。','形成酰胺后，原来的正电荷消失。组蛋白与带负电的 DNA 之间的静电吸引可减弱，从而影响染色质的可及性。'],
 'R 表示侧链所连的蛋白质部分。读图时注意区分侧链氨基和肽链主链上的氮。','histone')
add('dna','b16 c20','新核苷酸接在 DNA 的哪一端？','DNA合成 DNA复制 磷酸二酯键 3′-OH 3′羟基 dNTP 脱氧核糖','82.0',
 ['原链 3′ 端 ＋ 新的脱氧核苷三磷酸','DNA 聚合酶 · 释放焦磷酸','新链的末端仍有 3′-OH'],
 ['D₁ 1OH + Pᵧ O Pᵦ O 2Pₐ O D₂ OH','D₁ 1O !2Pₐ O D₂ OH + Pᵦ O Pᵧ'],
 ['3′-羟基','α 磷酸','新磷酸二酯键'],
 ['原有 DNA 链末端的 3′-OH 提供氧原子。缺少这个羟基，聚合酶就无法按通常方式把下一个核苷酸接到这里。','按离新核苷的远近数磷酸基，最近的是 α 磷酸。原链 3′ 端的氧进攻这个磷，β 和 γ 磷酸一起作为焦磷酸离开。','保留下来的 α 磷酸连接前一个糖的 3′ 氧和后一个糖的 5′ 氧，形成 3′,5′-磷酸二酯键。新暴露的 3′-OH 让链继续沿 5′→3′ 延长。'],
 'D₁ 表示原链末端的核苷部分，D₂ 表示新核苷。图中 Pₐ、Pᵦ、Pᵧ 代表 α、β、γ 磷酸基，省略非桥氧及电荷。','dna')

add('glucose','tb1','葡萄糖的磷酸接在哪个碳上？','葡萄糖 葡萄糖6磷酸 葡糖激酶 己糖激酶 葡萄糖磷酸化 G6P 糖酵解 C6','7.0',
 ['葡萄糖的 C6 端 ＋ ATP','己糖激酶 · 转移磷酸基','葡萄糖-6-磷酸 ＋ ADP'],
 ['Glc′ CH₂ 1OH + ADP 2Pᵧ','Glc′ CH₂ 1O !2PO₃²⁻ + ADP'],
 ['C6 羟基','ATP 供磷','磷酸酯'],
 ['葡萄糖成环后，在环外能找到 —CH₂OH。这就是第 6 个碳所在的位置。己糖激酶把磷酸基接在这里的氧上。','从 ATP 末端转来一个磷酸基，同时生成 ADP。肝中的葡糖激酶催化同样的基团转移。','找原来的 —CH₂OH，它现在变成了 —CH₂—O—PO₃²⁻。带电的葡萄糖-6-磷酸不能经普通葡萄糖转运体自由出入，因此能留在细胞内继续代谢。'],
 'Glc′ 表示葡萄糖的 C1～C5 部分。Pγ 表示 ATP 的 γ 磷酸基。图中只展开反应部位。','glycolysis')
add('lactate','tb2 tp2','丙酮酸怎样变成乳酸？','丙酮酸 乳酸 乳酸脱氢酶 NADH 酮羰基 羟基 lactate','12.0 12.1',
 ['丙酮酸根','乳酸脱氢酶 · NADH ＋ H⁺ → NAD⁺','L-乳酸根'],
 ['CH₃ 1C=O 3COO⁻','CH₃ 2CH_OH 3COO⁻'],
 ['酮羰基','仲醇羟基','羧酸根'],
 ['沿着羧酸根向左看，中间的 C2 上有一个 C＝O。这个酮羰基接受来自 NADH 的还原当量。','C2 上原来的双键变为单键，出现 —CH(OH)—。这一步使 NADH 再生为 NAD⁺，让糖酵解能继续。','右端的 —COO⁻ 始终保留，三个碳都在。按反方向读，乳酸的羟基被氧化为羰基，NAD⁺ 接受还原当量变为 NADH。'],
 '按生理 pH 的常见离子形式表示，只画原子连接关系。乳酸脱氢酶催化可逆反应。','lactate')
add('alanine','mb23 b11','丙氨酸把哪个氮转走了？','丙氨酸氨基转移酶 转氨基 ALT 谷丙转氨酶 丙氨酸 α-酮酸','38.0 38.1',
 ['丙氨酸的碳骨架','转氨基 · 氮转给 α-酮戊二酸','丙酮酸的碳骨架'],
 ['3CH₃ 1CH_NH₃⁺ 3COO⁻','3CH₃ 2C=O 3COO⁻'],
 ['α-氨基','酮羰基','碳骨架'],
 ['连在 α 碳上的氨基是氮的来源。转氨酶借助磷酸吡哆醛暂时承接氨基，再把它交给 α-酮戊二酸。','失去氨基的丙氨酸在相应位置形成酮羰基，成为丙酮酸。接受氨基的 α-酮戊二酸则成为谷氨酸。','甲基、α 碳和羧基的三个碳仍连在一起。这个可逆反应同时联系了氨基酸代谢和糖代谢，净反应中不释放游离氨。'],
 '完整反应为丙氨酸 ＋ α-酮戊二酸 ⇌ 丙酮酸 ＋ 谷氨酸。图中展开丙氨酸这一侧。','alt')
add('glutamine','tb10','谷氨酸怎样再携带一个氮？','谷氨酸 谷氨酰胺 谷氨酰胺合成酶 酰胺氮 γ-羧基','39.0 39.1',
 ['谷氨酸','谷氨酰胺合成酶 · 消耗 ATP，结合氨','谷氨酰胺'],
 ['1⁻OOC CH₂ CH₂ 3CH_NH₃⁺ COO⁻','2H₂N !1C=O CH₂ CH₂ 3CH_NH₃⁺ COO⁻'],
 ['侧链羧基','酰胺氮','α-氨基'],
 ['谷氨酸有两个羧基。这一步反应的是最左边的侧链 γ-羧基。它先被 ATP 活化，随后与氨反应。','新增的氮以 —CONH₂ 的形式存在。谷氨酰胺酶水解这条酰胺键时，释放的就是这个氮。','右侧 α 碳上的氨基依然保留。这样，一个谷氨酰胺分子中就有一个 α-氨基氮和一个侧链酰胺氮。'],
 '侧链写在左边，右侧紧邻 α 碳的羧基用来定位。图中省略 ADP、无机磷酸等。','nitrogen')
add('gaba','tb16 tp16 tc16','谷氨酸脱去哪个羧基生成 GABA？','γ氨基丁酸 GABA 谷氨酸脱羧酶 α-羧基 谷氨酸','52.0',
 ['谷氨酸','谷氨酸脱羧酶 · 释放 CO₂','γ-氨基丁酸（GABA）'],
 ['2⁻OOC CH₂ CH₂ 3CH_NH₃⁺ 1COO⁻','2⁻OOC CH₂ CH₂ CH₂ 3NH₃⁺ + 1CO₂'],
 ['α-羧基','侧链羧基','氨基位置'],
 ['先找直接连着氨基的那个碳。紧挨它的 α-羧基在脱羧时离开，成为 CO₂。反应需要磷酸吡哆醛。','原来侧链远端的羧基留下，成为产物中唯一的羧基。五碳的谷氨酸因此变成四碳的氨基酸。','从保留的羧基向右，三个亚甲基依次是 α、β、γ 碳。氨基连在 γ 碳上，这就是“γ-氨基丁酸”的来历。'],
 '为突出碳的去向，图中省略反应消耗的 H⁺。按官能团位置给碳编号。','gaba')
add('thioester','mb54','辅酶 A 用哪里携带乙酰基？','乙酰辅酶A 乙酰CoA CoA 巯基 硫酯键 乙酰基','13.2 14.0 72.2',
 ['乙酰辅酶 A','硫酯键水解 · 加入 H₂O','乙酸 ＋ 辅酶 A'],
 ['2CH₃ 2C=O !1S CoA','2CH₃ 2C=O OH + 1HS CoA'],
 ['末端巯基','乙酰基','硫酯键'],
 ['游离辅酶 A 的末端有一个 —SH。接上酰基后，硫就处在羰基碳和辅酶 A 其余部分之间。','乙酰基是 CH₃—C(＝O)—。例如合成柠檬酸时，乙酰辅酶 A 贡献的是这个二碳单位。','紫色的 C—S 键属于硫酯。水解后辅酶 A 恢复为含巯基的形式。硫酯具有较高的酰基转移势，有利于酰基转移。'],
 '用水解反应说明硫酯键的位置。图中用中性乙酸表示产物，生理 pH 下主要为乙酸根。','energy')
add('beta','mb20 tc7','β 氧化为什么叫“β”氧化？','脂酰CoA β氧化 3酮脂酰CoA 硫解 β羟脂酰CoA','25.2 25.3',
 ['L-3-羟脂酰辅酶 A','第三步 · NAD⁺ → NADH ＋ H⁺','3-酮脂酰辅酶 A'],
 ['R 1CH_OH 2CH₂ 3C=O S CoA','R 1C=O 2CH₂ 3C=O S CoA'],
 ['β 碳','α 碳','硫酯羰基'],
 ['蓝绿色 α 碳再往左一位就是 β 碳。第三步把 β 碳上的羟基氧化成酮羰基，这也是这条途径名称的来历。','α 碳夹在两个羰基之间。下一步硫解时，α 碳和 β 碳之间的 C—C 键断开。','从右边硫酯羰基的碳开始编号，它是 C1。硫解后，C1 和 C2 一起成为乙酰辅酶 A 的二碳单位。'],
 'R 表示脂肪酸碳链剩余的部分。图中展开饱和脂肪酸 β 氧化的一轮反应中的第三步。','fat')
add('ketone','tb30 tc30','β-羟丁酸怎样变成乙酰乙酸？','β羟丁酸 乙酰乙酸 酮体 β羟丁酸脱氢酶','28.0',
 ['D-β-羟丁酸根','肝外利用方向 · NAD⁺ → NADH ＋ H⁺','乙酰乙酸根'],
 ['CH₃ 1CH_OH CH₂ 3COO⁻','CH₃ 2C=O CH₂ 3COO⁻'],
 ['β-羟基','酮羰基','羧酸根'],
 ['从右端羧基碳算起，羟基位于 C3，也就是 β 碳。β-羟丁酸按代谢分类属于酮体，结构上属于羟基酸。','羟基被氧化成酮羰基，同时生成 NADH。乙酰乙酸可在能够利用酮体的肝外组织中转为乙酰乙酰辅酶 A。','两者都有末端羧基，都能解离出 H⁺。三种酮体中的丙酮缺少羧基，不能像这两种酸一样贡献酸负荷。'],
 '图示反应可逆，方向与线粒体内 NADH 和 NAD⁺ 的相对水平有关。','ketone')

add('ester','b10 n21','脂肪酶水解的是哪根键？','酯键 甘油三酯 三酰甘油 甘油 脂肪酶 酯水解 胰脂肪酶','23.0 23.1 23.2 32.3',
 ['甘油酯的一条脂肪酸侧链','酯键水解 · 加入 H₂O','游离脂肪酸 ＋ 恢复的甘油羟基'],
 ['1R¹ 1C=O !2O CH₂ R²','1R¹ 1C=O OH + 2HO CH₂ R²'],
 ['脂酰基','甘油羟基','酯键'],
 ['左边的 R¹ 代表脂肪酸烃链。水解后它仍连着自己的羰基碳，得到游离脂肪酸。','右侧的氧来自甘油羟基。水解后，它与氢相连，重新出现 —OH。','观察羰基碳与甘油氧之间的 C—O 键。胰脂肪酶主要水解三酰甘油第 1、3 位的酯键，因此常得到 2-单酰甘油和两分子脂肪酸。'],
 '这里仅展开一个末端酯键，R² 代表甘油骨架其余部分及所连基团。','lipid')
add('ach','mp4','乙酰胆碱怎样结束一次信号？','乙酰胆碱 乙酰胆碱酯酶 胆碱 酯键 神经肌接头 ACh','',
 ['乙酰胆碱','乙酰胆碱酯酶 · 酯键水解','乙酸 ＋ 胆碱'],
 ['1CH₃ 1C=O !O CH₂ CH₂ 2N⁺(CH₃)₃','1CH₃ 1COOH + HO CH₂ CH₂ 2N⁺(CH₃)₃'],
 ['乙酰基','季铵基','水解位点'],
 ['左侧的 CH₃CO— 是乙酰基。它与胆碱的羟基形成酯。酯键水解后，这个部分成为乙酸。','右端氮连着三个甲基和一段碳链，形成带正电的季铵基。它保留在胆碱上。胆碱可被突触前末梢重新摄取。','乙酰胆碱酯酶在神经肌接头间隙快速水解中间的酯键。完整递质浓度下降，受体的激活随之终止。'],
 '图中省略水分子，用乙酸表示水解产物。生理 pH 下主要为乙酸根。','ach')
add('buffer','tp9 tb9 mp32 tc9','二氧化碳怎样变成可运输的碳酸氢根？','碳酸氢根 碳酸酐酶 碳酸氢盐缓冲 CO2 二氧化碳运输 HCO3','75.0 75.1 78.0 78.1',
 ['二氧化碳 ＋ 水','碳酸酐酶催化水合，随后碳酸解离','碳酸氢根 ＋ 氢离子'],
 ['O ~1C ~O + 2H₂O','2HO 1C=O 3O⁻ + 3H⁺'],
 ['中心碳','水合','酸碱平衡'],
 ['CO₂ 的中心碳两侧各有一个氧。水合反应在这个碳上发生，整个转运过程中碳原子数不变。','红细胞中碳酸酐酶加快 CO₂ 与水之间的可逆水合反应。生成的碳酸可迅速解离。','组织端形成的 H⁺ 可被血红蛋白缓冲，HCO₃⁻ 可经氯离子交换进入血浆。肺部反向进行，CO₂ 被呼出。'],
 '完整平衡为 CO₂ ＋ H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ ＋ H⁺。图中只画碳酸氢根的一种共振式。','buffer')
add('alcohol','b27','乙醇在肝里先变成什么？','乙醇 乙醛 乙醇脱氢酶 羟基 醛基 酒精代谢','72.0',
 ['乙醇','乙醇脱氢酶 · NAD⁺ → NADH ＋ H⁺','乙醛'],
 ['3CH₃ 1CH₂ 1OH','3CH₃ 2C=O 2H'],
 ['伯醇','醛基','甲基'],
 ['找和羟基相连的那个碳。乙醇的 —CH₂OH 是伯醇结构。氧化时，这个碳和羟基各失去一个氢。','右侧变为 —CHO。羰基碳上还连着一个氢，这正是醛基区别于酮羰基的结构线索。','左边的 —CH₃ 保留。下一步乙醛脱氢酶把醛基氧化成羧基，生成乙酸，碳原子数仍是两个。'],
 '图示肝内乙醇代谢的主要起始反应。两次连续氧化分别生成 NADH。','alcohol')
add('glycogen','tb0','糖原怎样接入一个新的葡萄糖？','糖原 糖原合酶 UDP葡萄糖 α1,4糖苷键 非还原端 糖原合成','1.2',
 ['UDP-葡萄糖 ＋ 糖原非还原端','糖原合酶 · 释放 UDP','糖原延长一个葡萄糖残基'],
 ['1Glc₁ O UDP′ + 2HO 2Glc₄ R','1Glc₁ !2O 2Glc₄ R + UDP'],
 ['供体 C1','受体 C4','α-1,4 键'],
 ['新来的葡萄糖由 UDP-葡萄糖提供。要找到的是新糖的第 1 个碳，也叫异头碳。','原糖链非还原端葡萄糖的 C4 上有一个可用羟基，这个羟基的氧留在形成的糖苷键里。','供体 C1 与受体 C4 经氧相连，形成 α-1,4-糖苷键。形成分支时，分支酶把一段糖链接到另一个葡萄糖的 C6 羟基上。'],
 '局部示意。Glc₁、Glc₄ 的下标表示成键的碳位，R 表示原糖链，UDP′ 表示离去基团中除桥氧以外的部分。','glycogen')
add('hydrolysis','mb5 tb21 tp12','水解肽键后为什么多出两个末端？','肽键水解 蛋白酶 酶原激活 消化 水解反应','',
 ['多肽中的一个肽键','蛋白酶催化 · 加入 H₂O','两个片段各多出一个末端'],
 ['R¹ 1C=O !2NH R²','R¹ 1C=O 1OH + 2H₂N R²'],
 ['新羧基端','新氨基端','断裂的键'],
 ['原来处于肽键中的羰基碳接上 —OH，成为一段肽链新的羧基端。','原肽键中的氮获得氢，成为另一段肽链新的氨基端。','水解时切断的是肽键中的 C—N 键。切开一处，净消耗一分子水。有限水解可使某些酶原的活性中心暴露或成形。'],
 'R¹ 和 R² 表示两侧的肽链片段。用中性简式展示成键变化。','hydrolysis')
add('fumarate','mb6','延胡索酸如何水合成苹果酸？','延胡索酸 苹果酸 延胡索酸酶 双键 水合 三羧酸循环','14.6',
 ['延胡索酸根（反式）','延胡索酸酶 · 加入 H₂O','L-苹果酸根'],
 ['⁻OOC 1CH ~!1CH COO⁻','⁻OOC 2CH_OH 3CH₂ COO⁻'],
 ['碳碳双键','羟基','邻位碳'],
 ['两个羧酸根之间原来有一个碳碳双键。水合时双键变单键，两个碳原子各多形成一根单键。','一个碳接上 —OH，生成 L-苹果酸。这个羟基在循环的下一步被氧化成酮羰基，得到草酰乙酸。','另一个碳接上氢，由 —CH＝ 变成 —CH₂—。这一反应保留了全部四个碳。'],
 '简式只表示原子连接关系。底物为反式延胡索酸，酶选择性生成 L-苹果酸。','tca')

add('glycine','mb0','甘氨酸的正负电荷分别在哪里？','甘氨酸 两性离子 兼性离子 等电点 羧基 氨基 氨基酸 glycine','',
 ['较强酸性条件下的主要形式','提高 pH · 羧基先解离','近中性时的主要形式'],
 ['2H₃N⁺ 3CH₂ 1COOH','2H₃N⁺ 3CH₂ 1COO⁻ + H⁺'],
 ['α-羧基','α-氨基','α 碳'],
 ['羧基先失去一个 H⁺，由 —COOH 变为 —COO⁻。看左边仍有一个正电荷，整分子的净电荷就从 +1 变成了 0。','在接近中性的水溶液里，氨基主要以 —NH₃⁺ 存在。再显著提高 pH，它也会逐渐失去 H⁺，得到净电荷为 −1 的形式。','中间的 α 碳是 —CH₂—。连在它上面的两个氢彼此相同，因此甘氨酸的 α 碳没有手性。'],
 '净电荷为 0 的这一种微粒同时带有正、负电荷。等电点指溶液中分子的平均净电荷为零时的 pH。','glycine')
add('cholesterol','tc6 tb6','胆固醇怎样变成胆固醇酯？','胆固醇酯 游离胆固醇 胆固醇酯化 酰基转移 ACAT','',
 ['游离胆固醇 ＋ 脂酰辅酶 A','细胞内酰基转移 · 释放 CoA-SH','胆固醇酯'],
 ['St 1OH + R 2C=O S CoA','St 1O !2C=O R'],
 ['C3 羟基','脂酰基','酯键'],
 ['胆固醇的甾环骨架第 3 位连着一个羟基。它是游离胆固醇的亲水端，位于膜表面附近。','细胞内的酰基转移酶把脂酰辅酶 A 携带的 R—CO— 转给胆固醇。这里的 R 是脂肪酸的烃链。','酯化后原来的游离羟基消失，分子更疏水，适合在脂滴中储存。溶酶体内的酯酶又能把摄入的胆固醇酯水解成游离胆固醇和脂肪酸。'],
 'St 表示胆固醇除羟基以外的结构。图示细胞内 ACAT（SOAT）途径，血浆中 LCAT 使用磷脂酰胆碱供给脂酰基。','cholesterol')
const citations={
 peptide:['IUPAC · 肽的定义','https://goldbook.iupac.org/terms/view/P04479'],
 translation:['细胞的分子生物学 · 翻译','26829'],
 protein:['细胞的分子生物学 · 蛋白质结构','26830'],
 hydrolysis:['蛋白质一级结构','564343'],
 kinase:['细胞的分子生物学 · 蛋白质功能','26911'],
 histone:['表观遗传与代谢','585707'],
 dna:['DNA 聚合酶的催化机制','https://pmc.ncbi.nlm.nih.gov/articles/PMC4979536/'],
 glycolysis:['糖酵解','482303'],lactate:['无氧糖酵解','546695'],
 nitrogen:['谷氨酰胺和谷氨酸的人体代谢','https://pmc.ncbi.nlm.nih.gov/articles/PMC5945979/'],alt:['丙氨酸氨基转移酶','https://www.ncbi.nlm.nih.gov/mesh/68000410'],
 gaba:['神经科学 · GABA 和甘氨酸','11084'],energy:['细胞的分子生物学 · 催化与能量利用','26838'],
 fat:['脂肪酸氧化','556002'],ketone:['酮体代谢与酮症酸中毒','534848'],lipid:['脂解','560564'],
 ach:['神经科学 · 乙酰胆碱','11143'],buffer:['二氧化碳运输','532988'],alcohol:['乙醇的代谢','7116'],
 glycogen:['糖原代谢','539802'],tca:['延胡索酸水合酶','https://www.ncbi.nlm.nih.gov/mesh/68005649'],glycine:['蛋白质结构与功能','562260'],cholesterol:['脂质与脂蛋白的代谢','343489']
};
const scientific=(str)=>str.replaceAll('Pᵧ','Pγ').replaceAll('Pₐ','Pα').replaceAll('Pᵦ','Pβ');
const esc=str=>scientific(String(str)).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const glyph=(d,w=18)=>'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const molecule=glyph('M12 2 21 7v10l-9 5-9-5V7z M7 9l5-3 M17 9v6 M7 15l5 3',19);
const expand=glyph('M8.5 4H4v4.5M15.5 4H20v4.5M4 15.5V20h4.5M20 15.5V20h-4.5');
const exit=glyph('M6 6l12 12M18 6 6 18',22);
const colors=['#253347','#b4341e','#007169','#6044aa'],fills=['none','#ffe1d4','#ccf2e9','#e6deff'];
// Compute every label and branch width before drawing any bond.
const scriptChars={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','⁺':'+','⁻':'−','¹':'1','²':'2','³':'3','ᴬ':'A','ᴾ':'P'};
const pieces=label=>Array.from(scientific(label),char=>{
 const low='₀₁₂₃₄₅₆₇₈₉αβγ'.includes(char);
 const high='⁻⁺¹²³ᴬᴾ'.includes(char);
 return {str:scriptChars[char]||char,size:low||high?14:21,shift:low?5:high?-8:0}
});
const widths=new Map();
let ctx;
function atomSize(s){
 if(!s)return 0;
 if(!widths.has(s)){
  ctx??=document.createElement('canvas').getContext('2d');
  const width=pieces(s).reduce((n,p)=>{
   ctx.font='bold '+p.size+'px "Times New Roman", Times, "Liberation Serif",serif';
   return n+ctx.measureText(p.str).width
  },0);
  widths.set(s,width+1)
 }
 return widths.get(s)
}
function formula(label){
 let last=0;
 return pieces(label).map(p=>{
  const delta=p.shift-last;last=p.shift;
  return '<tspan dy="'+delta+'" font-size="'+p.size+'">'+p.str+'</tspan>';
 }).join('')
}
function parse(s){
 const a=s.split(' ').map(w=>{
  let [token,x]=w.split(/[=_]/),k=+(w.match(/[123]/)?.[0]||0);
  const label=token.replace(/[123!~]/g,''),branch=x||'',top=w.includes('='),base=atomSize(label),wide=Math.max(base,atomSize(branch));
  return {label,k,branch,top,base,wide,plus:label==='+',double:w.includes('~'),glow:w.includes('!')};
 });
 let end=0,prev;
 for(const t of a){
  let gap=prev?(t.plus||prev.plus?12:t.glow?32:19):0;
  t.x=end+gap+t.wide/2;end=t.x+t.wide/2;prev=t;
 }
 return {a,width:end,up:a.some(t=>t.top)?36:0,down:a.some(t=>t.branch&&!t.top)?37:0}
}
function line(x,y,x2,y2,c,d=1.8){return '<line x1="'+x+'" x2="'+x2+'" y1="'+y+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+d+'" stroke-linecap="round"/>'}
function region(k,html){
 return k?'<g data-rxpart="'+k+'" class="rxSite">'+html+'</g>':html
}
function drawRow(row,w,y){
 let x0=(w-row.width)/2,prev,s='';
 function txt(x,y,label,k){
  let f=formula(label);
  const len=atomSize(label);
  return (k?'<rect x="'+(x-len/2-4)+'" y="'+(y-15)+'" width="'+(len+8)+'" height="31" fill="'+fills[k]+'" rx="6"/>':'')+
   '<text class="rxAtom" x="'+x+'" y="'+(y+7)+'" fill="'+colors[k]+'">'+f+'</text>';
 }
 for(let t of row.a){
  const x=x0+t.x, end=x-t.base/2-3;
  if(prev&&!prev.plus&&!t.plus){
   const start=x0+prev.x+prev.base/2+3;
   const bond=t.glow?3:(prev.k===t.k?t.k:0);
   const c=colors[bond],half=t.double?2.4:0;
   s+=region(bond,(t.glow?'<rect fill="'+fills[3]+'" x="'+(start-2)+'" y="'+(y-11)+'" rx="5" width="'+(end-start+4)+'" height="22"/>':'')+line(start,y+half,end,y+half,c,t.glow?3.3:1.9)+(t.double?line(start,y-half,end,y-half,c):''));
  }
  let body=txt(x,y,t.label,t.k);
  if(t.branch){
   const by=y+(t.top?-36:37),bx=x-(t.label==='CH'?7.6:0);
   body+=t.top?line(bx-2.5,y-10,bx-2.5,by+10,colors[t.k])+line(bx+2.5,y-10,bx+2.5,by+10,colors[t.k]):line(bx,y+11,bx,by-11,colors[t.k]);
   body+=txt(bx+(atomSize(t.branch)-16.4)/2,by,t.branch,t.k)
  }
  s+=region(t.k,body);prev=t;
 }
 return s
}
function svg(e){
 let [a,b]=e.structures.map(parse);
 const w=Math.ceil(Math.max(365,a.width+35,b.width+35));
 const ya=47+a.up,m=ya+a.down+38,yb=m+38+b.up,h=yb+b.down+47;
 const label=(s,y,cl)=>'<text class="rxText '+cl+'" x="'+w/2+'" y="'+y+'">'+esc(s)+'</text>';
 ctx.font='500 13px system-ui,sans-serif';
 const arrowX=Math.max(19,w/2-ctx.measureText(e.labels[1]).width/2-17);
 const met=label(e.labels[1],m+5,'rxChange').replace('x="'+w/2+'"','x="'+(w/2+10)+'"');
 return '<svg class="rxDrawing" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(e.labels.join('，')+'。'+e.notes.join(''))+'">'+
 label(e.labels[0],17,'')+drawRow(a,w,ya)+
 '<g fill="#8c8175">'+line(9,m,Math.max(10,arrowX-15),m,'#ede6df',1)+line(w-arrowX+15,m,w-9,m,'#ede6df',1)+'<path d="M'+arrowX+' '+(m-11)+'v22m-6-6 6 6 6-6" stroke="#ac3c29" fill="none" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>'+met+'</g>'+
 '<g class="rxAfter">'+drawRow(b,w,yb)+label(e.labels[2],h-7,'')+'</g></svg>'
}

const route=(e,uid=e.units[0])=>school.blocks[uid].url+'~'+e.id;
// Only map names or structural fragments to sites actually discussed in each figure.
// Use separate aliases for neutral and ionized forms.
const aliases={
 peptide:['羧基 COOH 羰基碳 C=O','氨基 NH2 H2N','肽键 酰胺键 CONH'],
 ribosome:['酯键 羰基碳 C=O','氨基 NH2 H2N α氨基','肽键 CONH'],
 disulfide:['巯基 SH 硫醇','HS','二硫键 S—S'],
 phosphorylation:['羟基 OH 丝氨酸羟基','γ磷酸','磷酸酯键'],
 acetylation:['氨基 NH2','CH3CO 乙酰基','酰胺键 CONH'],
 dna:['羟基 3′OH 3’OH 3\'OH OH','α磷酸','磷酸二酯键'],
 glucose:['羟基 OH C6羟基','γ磷酸','磷酸酯键'],
 lactate:['酮羰基 羰基 C=O','羟基 OH','羧酸根 COO⁻'],
 alanine:['氨基 NH3⁺','羰基 C=O','碳骨架'],
 glutamine:['羧基 羧酸根 COO⁻','酰胺基 CONH2','氨基 NH3⁺'],
 gaba:['羧基 羧酸根 COO⁻','γ羧基','氨基 NH3⁺'],
 thioester:['巯基 SH HSCoA','CH3CO','硫酯键 COSCoA'],
 beta:['羟基 OH 酮羰基','α碳','羰基 C=O 硫酯键'],
 ketone:['羟基 OH','羰基 C=O','羧酸根 COO⁻'],
 ester:['酰基','羟基 OH','酯键'],
 ach:['乙酰基 CH3CO','季铵基','酯键'],
 buffer:['CO2','水合','HCO3⁻'],
 alcohol:['羟基 OH CH2OH','醛基 CHO','甲基 CH3'],
 glycogen:['糖基','羟基 OH','α1,4糖苷键 糖苷键'],
 hydrolysis:['羧基 COOH','氨基 NH2 H2N','肽键 CONH'],
 fumarate:['双键 C=C','羟基 OH','邻位碳'],
 glycine:['羧基 COOH 羧酸根 COO⁻','氨基 NH3⁺','α碳'],
 cholesterol:['羟基 OH','酰基','酯键']
};
for(const e of Object.values(registry)){
 e.sites=e.keys.map((k,i)=>[k,...aliases[e.id][i].split(' ')]);
}
function selectPart(card,part){
 if(!card||!['1','2','3'].includes(part))return '';
 toggle(card,part);
 return '~'+part
}
const peers={peptide:'ribosome',ribosome:'peptide',disulfide:'peptide',hydrolysis:'peptide',alanine:'lactate',lactate:'alanine',gaba:'glutamine',glutamine:'gaba',glycine:'peptide',ester:'thioester',thioester:'ester',acetylation:'phosphorylation',phosphorylation:'acetylation',glucose:'glycogen',glycogen:'glucose',beta:'ketone',ketone:'beta'};
function section(e,big=false,selected=0){
 const [source,ref]=citations[e.source],href=ref.startsWith('https:')?ref:'https://www.ncbi.nlm.nih.gov/books/NBK'+ref+'/';
 const alt=registry[peers[e.id]],other=alt&&!big?'<a class="rxMore" href="'+route(alt)+'">对照阅读 · '+esc(alt.title)+' ↗</a>':'';
 const active=selected||e.start||3;
 return '<section class="rxCard" data-chem="'+e.id+'" data-current="'+active+'" aria-label="'+e.title+'">'+
 '<div class="rxTop"><div class="rxFlag">'+molecule+'结构式</div><button type="button" class="rxTool" data-rx="'+(big?'close':'zoom')+'" aria-label="'+(big?'关闭放大图':'放大结构式')+'">'+(big?exit:expand+'放大')+'</button></div>'+
 '<div class="rxHeading">'+e.title+'</div><div class="rxBody"><div class="rxPane"><div class="rxPlot">'+svg(e)+'</div></div>'+
 '<div class="rxAside"><div class="rxKeys" role="group" aria-label="点选反应部位">'+e.keys.map((s,j)=>'<button type="button" data-rxpart="'+(j+1)+'" aria-pressed="'+(active===j+1)+'"><i></i>'+esc(s)+'</button>').join('')+'</div>'+
 '<div class="rxExplain" aria-live="polite"><b>'+esc(e.keys[active-1])+'</b><span>'+esc(e.notes[active-1])+'</span></div>'+
 '<div class="rxCaption">'+esc(e.caption)+'</div></div></div>'+
 '<div class="rxBottom"><button type="button" class="rxTool" data-rx="mask" aria-pressed="false">遮住产物</button><a class="rxSource" href="'+href+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(source)+'" title="'+esc(source)+'">'+(e.source==='peptide'?'IUPAC':'NCBI')+' 资料 ↗</a></div>'+other+'</section>';
}
function tool(e){
 if(!e)return '';
 return '<button type="button" class="rxShortcut" data-open-chem="'+e.id+'">'+molecule+'<span>看结构式 · '+e.title+'</span>'+expand+'</button>'
}
function toggle(card,k){
 const e=registry[card.dataset.chem];card.dataset.current=String(k);
 card.querySelectorAll('.rxKeys button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rxpart===String(k))));
 card.querySelector('.rxExplain b').textContent=scientific(e.keys[k-1]);
 card.querySelector('.rxExplain span').textContent=scientific(e.notes[k-1]);
}
function mask(card,hidden){
 card.classList.toggle('rxMasked',hidden);
 const b=card.querySelector('[data-rx=mask]');
 b.setAttribute('aria-pressed',String(hidden));
 b.textContent=hidden?'显示产物':'遮住产物';
}
function fitZoom(card,fit){
 const btn=card.querySelector('[data-rx=fit]');
 card.classList.toggle('rxFit',fit);
 btn.textContent=fit?'放大结构':'查看全图';
 const pane=card.querySelector('.rxPane');
 pane.scrollLeft=Math.max(0,(pane.scrollWidth-pane.clientWidth)/2)
}
function zoom(e,card){
 const dlg=document.createElement('dialog');
 dlg.setAttribute('aria-label',e.title);
 dlg.className='rxZoom';
 dlg.innerHTML=section(e,true,card?Number(card.dataset.current):0);
 const fc=dlg.querySelector('.rxCard');
 if(card?.classList.contains('rxMasked'))mask(fc,true);
 dlg.addEventListener('keydown',ev=>ev.stopPropagation());
 dlg.addEventListener('click',ev=>{if(ev.target===dlg)dlg.close()});
 dlg.addEventListener('close',()=>{
  if(card?.isConnected){toggle(card,fc.dataset.current);mask(card,fc.classList.contains('rxMasked'))}
  dlg.remove()
 });
 fc.querySelector('.rxFlag').insertAdjacentHTML('afterend','<button type="button" class="rxTool" data-rx="fit"></button>');
 document.body.append(dlg);dlg.showModal();
 fitZoom(fc,!card);
}
document.addEventListener('click',ev=>{
 let b=ev.target.closest('[data-rxpart],[data-rx],[data-open-chem]');
 if(!b)return;
 if(b.dataset.openChem){zoom(registry[b.dataset.openChem]);return}
 let card=b.closest('.rxCard');if(!card)return;
 if(b.dataset.rxpart){
  toggle(card,Number(b.dataset.rxpart));
  const pane=card.querySelector('.rxPane');
  if(pane.scrollWidth>pane.clientWidth){
   const atoms=[...card.querySelectorAll('.rxDrawing [data-rxpart="'+b.dataset.rxpart+'"]')];
   const anchor=atoms[0];
   if(anchor)pane.scrollLeft+=anchor.getBoundingClientRect().left-pane.getBoundingClientRect().left-pane.clientWidth/2+anchor.getBoundingClientRect().width/2;
  }
 }
 if(b.dataset.rx==='fit')fitZoom(card,!card.classList.contains('rxFit'));
 if(b.dataset.rx==='mask')mask(card,!card.classList.contains('rxMasked'));
 if(b.dataset.rx==='zoom')zoom(registry[card.dataset.chem],card);
 if(b.dataset.rx==='close')b.closest('dialog')?.close();
});
function render(uid,concept=''){
 return (byUnit[uid]||[]).filter(e=>(e.under?.[uid]||'')===concept).map(e=>section(e)).join('')
}
function byAnchor(uid){
 const [,key,part]=location.hash.split('~');
 const card=key&&byUnit[uid]?.some(e=>e.id===key)?document.querySelector('#kp'+uid+' .rxCard[data-chem="'+key+'"]'):null;
 selectPart(card,part);
 return card
}
function searchTerms(uid){return (byUnit[uid]||[]).map(e=>e.title+' '+e.terms.join(' ')+' 结构式 '+e.sites.flat().join(' ')).join(' ')}
function indices(list){
 return list.flatMap(t=>(byUnit[t.id]||[]).map(e=>({name:e.terms[0],url:route(e,t.id),unit:t.id})))
}
// Prefer a cue from the question. An incidental noun in an explanation
// or a distractor should not suggest a different reaction to the reader.
const rxCues=[
 ['hydrolysis',/肽键.{0,6}(水解|断裂|切断)|(?:水解|切割|断开|切断).{0,6}肽键|酶原激活|蛋白水解酶/],
 ['ribosome',/肽酰转移|肽链延伸|肽酰trna|核糖体.*肽键|肽键.*核糖体/],
 ['disulfide',/二硫键|胱氨酸的形成|巯基氧化/],
 ['peptide',/肽键|二肽|成肽|甘氨酰丙氨酸/],
 ['acetylation',/组蛋白.{0,9}乙酰化|乙酰化.{0,9}组蛋白|赖氨酸乙酰化/],
 ['phosphorylation',/蛋白质?磷酸化|(?:丝|苏|酪)氨酸.{0,6}磷酸化|蛋白激酶/],
 ['dna',/dna(?:链延长|复制|聚合酶|合成)|脱氧核苷三磷酸|dntp|磷酸二酯键/],
 ['ach',/乙酰胆碱|神经肌(?:肉)?接头|(?:^|[^a-z])ach(?:e)?(?![a-z])/],
 ['alcohol',/乙醇|乙醛|酒精代谢/],
 ['glycogen',/糖原合成|糖原合酶|udp葡萄糖|非还原端/],
 ['glucose',/己糖激酶|葡萄?糖激酶|葡萄?糖.{0,4}磷酸化|糖酵解第一步/],
 ['lactate',/乳酸脱氢酶|丙酮酸.{0,8}乳酸|乳酸.{0,8}丙酮酸|乳酸发酵|乳酸生成|无氧酵解/],
 ['alanine',/丙氨酸氨基转移酶|葡萄糖丙氨酸|转氨基|谷丙转氨酶|(?:^|[^a-z])alt(?![a-z])/],
 ['gaba',/氨基丁酸|gaba|谷氨酸脱羧/],
 ['glutamine',/谷氨酰胺|酰胺氮/],
 ['thioester',/硫酯键|乙酰基转移|辅酶a.{0,5}巯基/],
 ['beta',/β氧化|β羟脂酰|β酮脂酰|脂肪酸氧化/],
 ['ketone',/乙酰乙酸|β羟丁酸|酮体/],
 ['cholesterol',/胆固醇酯|游离胆固醇/],
 ['ester',/甘油三酯|三酰甘油|甘油三脂|脂肪酶|脂肪动员/],
 ['buffer',/碳酸酐酶|碳酸氢|二氧化碳.{0,5}(运输|转运)|hco3/],
 ['fumarate',/延胡索酸|富马酸/],
 ['glycine',/两性离子|兼性离子|甘氨酸.{0,8}(电荷|电离|等电点)|氨基酸的等电点/]
];
function quiz(text,topic,stem=''){
 for(const part of [stem,text]){
  const clean=school.normalize(part);
  const r=rxCues.find(([,pattern])=>pattern.test(clean));
  if(r)return tool(registry[r[0]]);
 }
 return ''
}
registry.peptide.under={b1:'肽键'};
registry.disulfide.under={b1:'二硫键'};
registry.ribosome.under={n11:'肽酰转移酶中心'};
registry.alanine.under={b11:'葡萄糖-丙氨酸循环'};
registry.hydrolysis.start=3;
registry.dna.start=1;
registry.alanine.start=1;
registry.glucose.start=1;
registry.ribosome.start=3;
registry.peptide.start=3;
registry.phosphorylation.start=1;
registry.acetylation.start=1;
for(const k of ['lactate','ketone','beta','glycine','gaba','glutamine','alcohol','fumarate'])registry[k].start=1;
window.Chemistry={entries:Object.values(registry),byUnit,render,byAnchor,selectPart,indices,searchTerms,quiz,route,steps,tool,
 step:(m,l)=>tool(steps[m+'.'+l]),substance:n=>tool(byTerm[n.trim()]),section};
})();
