window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 5 ---------------- */
{
id:'u05', no:5, title:'조직', en:'Tissues', topic:'Tissues',
problem:{
 title:'줄무늬 힘줄, 갑자기 까매지는 힘줄',
 scene:`<p>발뒤꿈치 통증 환자의 아킬레스건(Achilles tendon)을 길게(long axis) 보니, 가는 실이 나란히 늘어선 <b>줄무늬</b>처럼 보입니다. 바로 위 피하지방은 전혀 다른 무늬입니다.</p><p>선배가 경고합니다. "프로브를 조금만 기울여도 힘줄이 갑자기 <b>까맣게</b> 보일 때가 있어. 그걸 파열로 착각하면 안 돼."</p>`,
 mission:'힘줄과 피하지방이 각각 어떤 조직인지 분류하고, 힘줄 조직의 구조(섬유가 어떻게 놓였는지)로 줄무늬 모양과 각도에 따른 밝기 변화를 설명하라.'
},
guess:'힌트: 몸의 조직은 크게 몇 종류일까? 힘줄은 무엇을 무엇에 연결할까? 섬유가 한 방향으로 나란하면 무엇이 달라질까?',
tools:[
 ['4대 조직 (four primary tissues)','상피, 결합, 근육, 신경조직.'],
 ['상피조직 분류 (epithelium)','층 수와 세포 모양으로 이름 붙이기.'],
 ['결합조직의 재료와 종류 (connective tissue)','세포 + 섬유 + 바탕질. 섬유의 종류와 배열이 조직의 성질을 정한다.'],
 ['근육조직과 신경조직, 조직의 치유','나머지 두 조직과, 혈관이 적은 조직이 느리게 낫는 이유.']
],
steps:[
 {q:'간, 피부, 힘줄, 심장, 뇌는 모두 다르게 생겼다. 이것들을 이루는 "조직"은 몇 가지로 묶을 수 있을까?',
  hint:'덮는 것, 연결·지지하는 것, 움직이는 것, 신호를 전하는 것.',
  title:'4대 조직 (Four primary tissue types)',
  body:`<div class="tbl"><table><tr><th>조직</th><th>핵심 역할</th><th>예</th></tr>
<tr><td>Epithelial tissue</td><td>덮기, 안감, 분비, 흡수</td><td>피부 표피, 혈관 안쪽, 샘</td></tr>
<tr><td>Connective tissue</td><td>연결, 지지, 보호, 운반</td><td>힘줄, 지방, 연골, 뼈, 혈액</td></tr>
<tr><td>Muscle tissue</td><td>수축으로 움직임</td><td>골격근, 심장근, 민무늬근</td></tr>
<tr><td>Nervous tissue</td><td>신호 전달과 처리</td><td>뇌, 척수, 신경</td></tr></table></div><p>조직을 현미경으로 공부하는 학문이 <b>histology</b>입니다.</p>`},
 {q:'혈관 안쪽, 신장 세관, 장 안쪽, 피부, 방광 안쪽의 상피는 왜 모양이 다를까?',
  hint:'얇아야 물질이 잘 통과하고, 두꺼워야 잘 버틴다.',
  title:'상피조직 (Epithelial tissue)',
  body:`<p>특징: 세포가 빽빽하고, 한쪽(apical)은 비어 있고 다른 쪽(basal)은 <b>basement membrane</b>에 붙으며, <b>혈관이 없다(avascular)</b>. 이름 = 층 수 + 표면 세포 모양.</p>
<div class="tbl"><table><tr><th>이름</th><th>대표 위치</th><th>잘하는 일</th></tr>
<tr><td>Simple squamous</td><td>혈관 안쪽(endothelium), 장막(mesothelium), 폐포</td><td>확산, 여과</td></tr>
<tr><td>Simple cuboidal</td><td>신장 세관, 갑상샘 여포</td><td>분비, 흡수</td></tr>
<tr><td>Simple columnar</td><td>위장관 안쪽</td><td>흡수, 분비</td></tr>
<tr><td>Pseudostratified ciliated columnar</td><td>기관(trachea)</td><td>점액 이동</td></tr>
<tr><td>Stratified squamous</td><td>피부(keratinized), 식도·입안(nonkeratinized)</td><td>마모에 대한 보호</td></tr>
<tr><td>Transitional (urothelium)</td><td>방광, 요관</td><td>늘어남</td></tr></table></div>
<p>샘(gland): 관을 통해 표면으로 분비하면 <b>exocrine</b>(땀샘, 침샘), 혈액으로 호르몬을 내보내면 <b>endocrine</b>.</p>`},
 {q:'결합조직은 세포보다 세포 사이의 재료가 더 많다. 그 재료에는 무엇이 있고, 섬유가 한 방향으로 나란히 놓이면 어떤 조직이 될까?',
  hint:'잡아당기는 힘을 한 방향으로 견뎌야 하는 구조를 생각해 보자.',
  title:'결합조직 (Connective tissue)',
  body:`<p>구성 = <b>세포</b>(fibroblast, adipocyte, macrophage, mast cell 등) + <b>섬유</b> + <b>바탕질(ground substance)</b>. 섬유와 바탕질을 합쳐 extracellular matrix라 한다.</p>
<ul><li>섬유: <b>collagen</b>(질기고 잘 안 늘어남), <b>elastic</b>(늘었다 돌아옴), <b>reticular</b>(가는 그물, 지지)</li></ul>
<div class="tbl"><table><tr><th>종류</th><th>특징</th><th>예</th></tr>
<tr><td>Loose: areolar</td><td>섬유가 느슨하게 얽힘</td><td>피부 아래, 장기 사이</td></tr>
<tr><td>Loose: adipose</td><td>지방세포가 대부분</td><td>피하지방, 신장 주위</td></tr>
<tr><td><b>Dense regular</b></td><td>collagen 다발이 <b>한 방향으로 나란히</b></td><td><b>힘줄(tendon), 인대(ligament)</b></td></tr>
<tr><td>Dense irregular</td><td>collagen이 여러 방향으로 얽힘</td><td>진피(dermis), 장기 피막</td></tr>
<tr><td>Hyaline cartilage</td><td>매끈, 가장 흔한 연골</td><td>관절면, 갈비연골, 기관, 태아 골격</td></tr>
<tr><td>Fibrocartilage</td><td>collagen이 굵고 많아 질김</td><td>추간판, 반달연골(meniscus), 치골결합</td></tr>
<tr><td>Elastic cartilage</td><td>탄력섬유가 많아 휘어짐</td><td>귓바퀴, 후두덮개(epiglottis)</td></tr>
<tr><td>Bone, Blood</td><td>단단한 바탕질 / 액체 바탕질(plasma)</td><td>7단원 / 해부생리 II</td></tr></table></div>`},
 {q:'근육조직 세 가지는 현미경에서 어떻게 구별할까? 그리고 힘줄은 왜 다치면 오래 걸려 나을까?',
  hint:'줄무늬, 핵의 수, 의지로 움직이는지를 보자. 회복에는 혈액 공급이 중요하다.',
  title:'근육조직, 신경조직, 조직의 치유',
  body:`<div class="tbl"><table><tr><th>근육</th><th>줄무늬</th><th>조절</th><th>특징</th></tr>
<tr><td>Skeletal</td><td>있음(striated)</td><td>수의적</td><td>길고 핵이 여러 개</td></tr>
<tr><td>Cardiac</td><td>있음</td><td>불수의적</td><td>가지 침, <b>intercalated disc</b>로 연결</td></tr>
<tr><td>Smooth</td><td>없음</td><td>불수의적</td><td>방추형, 장기·혈관 벽</td></tr></table></div>
<p><b>Nervous tissue</b> = 신호를 전하는 neuron + 이를 돕는 neuroglia(10단원).</p>
<p><b>치유</b>: 같은 세포로 채우면 <b>regeneration</b>, 섬유성 흉터 조직으로 채우면 <b>fibrosis</b>. 혈관이 적은 조직(dense regular CT, 연골)은 회복에 필요한 재료가 잘 오지 않아 느리게 낫는다.</p>`}
],
solve:`<ol>
<li><b>힘줄 = dense regular connective tissue</b>. Collagen 섬유 다발이 당기는 방향으로 <b>나란히</b> 놓이고, 그 사이에 fibroblast가 줄지어 있다. 그래서 긴 축으로 보면 가는 줄이 평행하게 늘어선 무늬(fibrillar pattern)로 보인다.</li>
<li><b>피하지방 = adipose tissue</b>(loose CT). 지방세포 덩어리(소엽)가 얇은 결합조직 칸막이로 나뉘어 있어 힘줄과 다른 무늬를 보인다.</li>
<li>섬유가 한 방향으로 나란한 구조는 소리가 들어오는 각도에 따라 되돌아오는 신호가 크게 달라진다. 섬유에 수직으로 맞으면 밝고, 기울어지면 어둡게 보일 수 있다. 이것을 <b>anisotropy</b>라 하며 조직 구조 때문에 생기는 착시(artifact)다. 파열인지 보려면 프로브를 섬유에 수직으로 다시 맞춰 본다.</li>
</ol>`,
sono:`<p>근골격(MSK) 초음파에서 힘줄, 인대, 신경 등 섬유가 나란한 구조는 모두 anisotropy를 보일 수 있습니다. "어떤 조직인가 → 섬유가 어떻게 놓였는가 → 그래서 어떻게 보이는가"의 순서로 생각하는 습관이 이 단원의 목표입니다.</p>`,
quiz:[
 {q:'혈관 안쪽(endothelium)을 이루는 상피는?',o:['Simple squamous','Stratified squamous','Simple columnar','Transitional'],a:0,e:'얇아서 물질이 쉽게 지나가는 simple squamous epithelium.'},
 {q:'소변이 차면 늘어나는 방광 안쪽 상피는?',o:['Simple cuboidal','Transitional','Pseudostratified','Simple squamous'],a:1,e:'Transitional epithelium(urothelium)은 늘어나며 모양이 변한다.'},
 {q:'힘줄(tendon)을 이루는 조직은?',o:['Dense irregular CT','Dense regular CT','Areolar CT','Hyaline cartilage'],a:1,e:'Collagen이 한 방향으로 나란한 dense regular CT.'},
 {q:'추간판과 무릎 반달연골(meniscus)을 이루는 연골은?',o:['Hyaline cartilage','Elastic cartilage','Fibrocartilage','Bone'],a:2,e:'굵은 collagen이 많아 압력과 충격을 견디는 fibrocartilage.'},
 {q:'Intercalated disc가 있는 근육은?',o:['Skeletal muscle','Cardiac muscle','Smooth muscle','모든 근육'],a:1,e:'심장근 세포는 intercalated disc로 연결되어 함께 수축한다.'}
],
terms:[['조직학','histology',''],['상피 / 결합 / 근육 / 신경 조직','epithelial / connective / muscle / nervous tissue',''],['기저막','basement membrane',''],['편평 / 입방 / 원주','squamous / cuboidal / columnar',''],['이행상피','transitional epithelium','= urothelium'],['치밀규칙결합조직','dense regular connective tissue','힘줄, 인대'],['유리연골 / 섬유연골 / 탄력연골','hyaline / fibro- / elastic cartilage',''],['사이원반','intercalated disc',''],['이방성','anisotropy','초음파 용어']],
check:['Anisotropy가 나타나는 정도와 각도는 장비와 구조마다 다릅니다. 검사 요령은 MSK 초음파 과목에서 (확인 필요)']
},

/* ---------------- 6 ---------------- */
{
id:'u06', no:6, title:'피부계', en:'Integumentary System', topic:'Integumentary system',
problem:{
 title:'"이 혹이 피부 몇 층에 있는지 말해 줘"',
 scene:`<p>팔에 1 cm 정도 말랑한 혹이 만져지는 환자입니다. 고주파 프로브(linear transducer)를 대니 화면 맨 위에 얇고 밝은 띠가 있고, 그 아래로 어두운 층에 밝은 실 같은 선들이 비스듬히 지나가고, 더 아래에 근육이 보입니다. 혹은 그 어두운 층 안에 있습니다.</p><p>의사: "이 혹이 피부의 어느 층에 있는지, 그 층에는 원래 뭐가 있는지 말해 줘."</p>`,
 mission:'피부를 바깥부터 순서대로 층 이름과 조직 종류로 말하고, 혹이 있는 층이 무엇이며 그 층에 원래 무엇이 들어 있는지 설명하라.'
},
guess:'힌트: 피부는 몇 개의 층일까? 땀샘과 털뿌리는 어느 층에 있을까? 피부 바로 아래의 지방층은 피부에 포함될까?',
tools:[
 ['피부의 큰 구조 (skin & hypodermis)','표피, 진피, 그리고 그 아래 피하층.'],
 ['표피의 층과 세포 (epidermal strata)','바닥층에서 만들어진 세포가 위로 올라가며 각질이 되는 과정.'],
 ['진피의 구조와 부속기관 (dermis & accessory structures)','혈관, 신경, 땀샘, 피지샘, 털주머니.'],
 ['피부의 기능과 화상 (functions & burns)','층 구조가 기능과 손상의 깊이를 설명한다.']
],
steps:[
 {q:'손등 피부를 꼬집어 들어 올리면 함께 딸려 오는 층은 어디까지일까?',
  hint:'피부(skin) = 두 층. 그 아래는 피부를 근육에 느슨하게 붙이는 층.',
  title:'피부와 피하층 (Skin & hypodermis)',
  body:`<ul><li><b>Integumentary system</b> = 피부 + 털, 손발톱, 땀샘, 피지샘 같은 부속기관.</li>
<li>피부(skin) = <b>epidermis</b>(표피: keratinized stratified squamous epithelium, 혈관 없음) + <b>dermis</b>(진피: 결합조직, 혈관과 신경 있음).</li>
<li>그 아래 <b>hypodermis</b>(subcutaneous layer, 피하층): areolar CT와 <b>adipose tissue</b>. 엄밀히는 피부에 포함되지 않지만 피부를 근육에 붙이고, 지방을 저장하며, 단열과 충격 흡수를 한다.</li></ul>`},
 {q:'피부 표면의 세포는 죽어 있는데 계속 떨어져 나가도 피부가 얇아지지 않는다. 새 세포는 어디서 오는 걸까?',
  hint:'가장 깊은 층에서 분열해 위로 밀려 올라온다.',
  title:'표피의 층 (Epidermal strata, 깊은 곳 → 표면)',
  body:`<ol><li><b>Stratum basale</b>: 한 줄의 줄기세포가 분열. melanocyte(멜라닌 생성), tactile(Merkel) cell.</li>
<li><b>Stratum spinosum</b>: 여러 겹의 keratinocyte, 면역을 맡는 dendritic(Langerhans) cell.</li>
<li><b>Stratum granulosum</b>: keratin이 쌓이고 세포가 죽기 시작.</li>
<li><b>Stratum lucidum</b>: <b>두꺼운 피부(손바닥, 발바닥)에만</b> 있는 투명한 층.</li>
<li><b>Stratum corneum</b>: 납작하고 죽은 keratin 세포 여러 겹. 방수와 마모 보호.</li></ol>
<p>표면부터 외우는 문장: "<b>C</b>ome <b>L</b>et's <b>G</b>et <b>S</b>un <b>B</b>urned" (corneum, lucidum, granulosum, spinosum, basale).</p>`},
 {q:'땀이 나고, 털이 자라고, 만지면 느끼고, 다치면 피가 난다. 이 일을 하는 구조는 표피와 진피 중 어디에 있을까?',
  hint:'표피에는 혈관이 없다.',
  title:'진피와 부속기관 (Dermis & accessory structures)',
  body:`<ul><li><b>Papillary layer</b>(유두층): 얇은 areolar CT. 표피 쪽으로 솟은 dermal papillae(지문의 바탕), 모세혈관, 가벼운 촉각 수용체(tactile/Meissner corpuscle).</li>
<li><b>Reticular layer</b>(그물층): 진피의 대부분. <b>dense irregular CT</b>라 여러 방향의 힘을 견딘다.</li>
<li>진피에 있는 것: 혈관, 신경과 감각 수용체, <b>sweat gland</b>(eccrine: 체온 조절 / apocrine: 겨드랑이·사타구니), <b>sebaceous gland</b>(피지), <b>hair follicle</b>, arrector pili muscle. 깊은 압력을 느끼는 lamellated(Pacinian) corpuscle은 진피 깊은 곳과 피하층에 있다.</li></ul>`},
 {q:'피부는 무엇을 해 주나? 화상의 "1도, 2도, 3도"는 무엇을 기준으로 나눌까?',
  hint:'손상이 어느 층까지 내려갔는지가 기준이다.',
  title:'피부의 기능과 화상 (Functions & burns)',
  body:`<p><b>기능</b>: 물리·화학·미생물로부터 보호, 수분 손실 방지, <b>체온 조절</b>(땀, 혈관 확장·수축), 감각, 자외선을 받아 <b>vitamin D</b> 합성의 첫 단계, 소량의 노폐물 배출.</p>
<div class="tbl"><table><tr><th>화상</th><th>깊이</th><th>특징</th></tr>
<tr><td>Superficial (1st degree)</td><td>표피</td><td>붉고 아픔</td></tr>
<tr><td>Partial-thickness (2nd degree)</td><td>표피 + 진피 일부</td><td>물집, 심한 통증</td></tr>
<tr><td>Full-thickness (3rd degree)</td><td>진피 전체 이상</td><td>신경이 파괴되어 통증이 적을 수 있음, 스스로 재생 어려움</td></tr></table></div>
<p>성인 화상 면적 추정의 <b>rule of nines</b>: 머리 9%, 팔 각 9%, 몸통 앞 18%, 몸통 뒤 18%, 다리 각 18%, 회음부 1%.</p>`}
],
solve:`<ol>
<li>바깥부터: <b>epidermis</b>(keratinized stratified squamous epithelium) → <b>dermis</b>(papillary: areolar CT, reticular: dense irregular CT) → <b>hypodermis</b>(areolar + adipose tissue) → 근막(fascia) → 근육.</li>
<li>화면 맨 위의 얇고 밝은 띠는 프로브에 가장 가까운 피부(표피+진피)다. 그 아래 어두운 층에 밝은 선이 지나가는 부분은 지방 소엽과 그 사이 결합조직 칸막이로 이루어진 <b>hypodermis(피하층)</b>다.</li>
<li>혹은 피하층 안에 있다. 이 층에는 원래 지방세포, 느슨한 결합조직, 그리고 피부로 가는 혈관과 신경이 지나간다. 피하층에 생기는 말랑한 혹의 흔한 예로 지방종(lipoma)이 있지만, 무엇인지 판단하는 것은 의사의 몫이다. 검사자는 "어느 층, 어떤 경계, 크기"를 정확히 기록한다.</li>
</ol>`,
sono:`<p>표재성 혹(superficial lump) 검사에서 "피부층인가, 피하층인가, 근막 아래인가"는 보고서의 핵심 문장입니다. 층의 순서와 각 층의 조직 종류를 알면 화면의 띠들이 이름을 갖게 됩니다.</p>`,
quiz:[
 {q:'세포 분열이 일어나는 표피의 가장 깊은 층은?',o:['Stratum corneum','Stratum granulosum','Stratum basale','Stratum lucidum'],a:2,e:'Stratum basale의 줄기세포가 분열해 위로 밀려 올라간다.'},
 {q:'손바닥과 발바닥의 두꺼운 피부에만 있는 층은?',o:['Stratum spinosum','Stratum lucidum','Stratum basale','Papillary layer'],a:1,e:'Stratum lucidum은 thick skin에만 있다.'},
 {q:'진피의 대부분을 이루는 층과 조직은?',o:['Papillary layer, areolar CT','Reticular layer, dense irregular CT','Hypodermis, adipose','Stratum corneum, keratin'],a:1,e:'Reticular layer는 dense irregular CT로 진피의 대부분이다.'},
 {q:'물집이 생기고 진피 일부까지 손상된 화상은?',o:['Superficial (1st)','Partial-thickness (2nd)','Full-thickness (3rd)','화상이 아님'],a:1,e:'표피와 진피 일부 = partial-thickness, 물집이 특징.'},
 {q:'피부가 자외선을 받아 합성을 시작하는 비타민은?',o:['Vitamin A','Vitamin C','Vitamin D','Vitamin K'],a:2,e:'자외선(UVB)으로 피부에서 vitamin D 합성이 시작된다.'}
],
terms:[['피부계','integumentary system',''],['표피 / 진피 / 피하층','epidermis / dermis / hypodermis','hypodermis = subcutaneous layer'],['바닥층 / 가시층 / 과립층 / 투명층 / 각질층','stratum basale / spinosum / granulosum / lucidum / corneum',''],['각질세포','keratinocyte',''],['멜라닌세포','melanocyte',''],['유두층 / 그물층','papillary / reticular layer',''],['땀샘 / 피지샘','sweat gland / sebaceous gland',''],['털주머니','hair follicle',''],['지방종','lipoma','']],
check:['피부 각 층이 초음파에서 몇 개의 띠로 구분되어 보이는지는 프로브 주파수와 부위에 따라 다릅니다 (확인 필요)']
},

/* ---------------- 7 ---------------- */
{
id:'u07', no:7, title:'뼈 조직과 뼈의 성장', en:'Bone Tissue & Ossification', topic:'Skeletal system (bone tissue)',
problem:{
 title:'"아기 엉덩이는 왜 초음파로 봐요?"',
 scene:`<p>생후 6주 아기가 고관절 초음파(발달성 고관절 이형성증 선별, DDH screening)를 받으러 왔습니다. 엄마가 묻습니다. "초음파는 뼈를 못 뚫는다면서요? 어른은 엑스레이로 뼈를 찍는데 아기는 왜 초음파로 봐요?"</p><p>같은 주에 본 15세 환자의 무릎 엑스레이에는 넓적다리뼈 끝에 어두운 가로선이 있었습니다. 실습생 친구는 "골절 아니야?"라고 합니다.</p>`,
 mission:'아기의 고관절을 초음파로 볼 수 있는 이유를 뼈가 만들어지는 과정(골화)으로 설명하고, 15세 환자의 어두운 가로선이 무엇이며 언제 사라지는지 말하라.'
},
guess:'힌트: 태어날 때 아기의 뼈는 어른의 뼈와 같은 재료로 되어 있을까? 뼈는 어디서 길이가 자랄까?',
tools:[
 ['긴뼈의 구조 (long bone anatomy)','뼈몸통, 뼈끝, 성장판, 골막.'],
 ['뼈 조직 (bone tissue)','치밀뼈의 osteon과 해면뼈의 trabeculae, 뼈 바탕질의 성분.'],
 ['뼈세포 (bone cells)','짓는 세포, 유지하는 세포, 허무는 세포.'],
 ['골화와 성장 (ossification & growth)','막속뼈되기와 연골속뼈되기, 성장판의 역할.'],
 ['재형성과 칼슘 조절 (remodeling & calcium homeostasis)','뼈는 평생 다시 지어지며 혈중 칼슘 창고 역할을 한다.']
],
steps:[
 {q:'넓적다리뼈(femur)를 세로로 자르면 어떤 부분들이 보일까?',
  hint:'가운데 긴 몸통, 양 끝의 볼록한 머리, 그 사이의 경계.',
  title:'긴뼈의 구조 (Long bone)',
  body:`<ul><li><b>Diaphysis</b>: 긴 몸통. 가운데에 <b>medullary cavity</b>(성인은 주로 yellow marrow).</li>
<li><b>Epiphysis</b>: 양 끝. 안쪽은 spongy bone과 red marrow, 관절면은 <b>articular cartilage</b>(hyaline)로 덮임.</li>
<li><b>Metaphysis</b>: diaphysis와 epiphysis 사이. 자라는 동안 여기에 <b>epiphyseal plate</b>(성장판, hyaline cartilage)가 있고, 성장이 끝나면 <b>epiphyseal line</b>으로 남는다.</li>
<li><b>Periosteum</b>: 뼈 바깥을 싸는 막(섬유층 + 뼈를 만드는 세포층). 힘줄과 인대가 perforating fiber로 붙는다. 안쪽 면은 <b>endosteum</b>이 덮는다.</li></ul>`},
 {q:'뼈는 왜 단단하면서도 잘 부러지지 않을까? 콘크리트와 철근에 비유하면?',
  hint:'단단함을 주는 무기질과 휘는 힘을 견디는 단백질 섬유.',
  title:'뼈 조직 (Bone tissue)',
  body:`<ul><li>바탕질 = 유기물(주로 <b>collagen</b>, 약 1/3: 휘어도 부러지지 않게 함) + 무기물(<b>hydroxyapatite</b>, 약 2/3: 단단함). collagen은 철근, 무기질은 콘크리트에 비유할 수 있다.</li>
<li><b>Compact bone</b>(치밀뼈): 기본 단위 <b>osteon (Haversian system)</b> = 가운데 <b>central canal</b>(혈관, 신경) + 동심원 층(<b>concentric lamellae</b>) + 층 사이 작은 방(<b>lacunae</b>)의 osteocyte + 이들을 잇는 가는 관(<b>canaliculi</b>). 가로로 잇는 관은 perforating(Volkmann) canal.</li>
<li><b>Spongy bone</b>(해면뼈): 가는 기둥인 <b>trabeculae</b>가 그물처럼 얽힘. osteon이 없고 사이에 red marrow가 있다.</li></ul>`},
 {q:'뼈는 한번 만들어지면 그대로일까? 누가 뼈를 짓고, 누가 허물까?',
  hint:'-blast는 "만드는", -clast는 "부수는", -cyte는 "자리 잡은 세포".',
  title:'뼈세포 (Bone cells)',
  body:`<div class="tbl"><table><tr><th>세포</th><th>역할</th></tr>
<tr><td>Osteogenic (osteoprogenitor) cell</td><td>줄기세포, osteoblast로 분화</td></tr>
<tr><td><b>Osteoblast</b></td><td>바탕질(osteoid)을 만들고 무기질화를 시작</td></tr>
<tr><td><b>Osteocyte</b></td><td>바탕질에 갇힌 성숙 세포. lacuna 안에서 뼈를 유지하고 자극을 감지</td></tr>
<tr><td><b>Osteoclast</b></td><td>핵이 여럿인 큰 세포. 뼈를 녹여 흡수(resorption). 혈액 단핵구 계열에서 유래</td></tr></table></div>`},
 {q:'태아의 뼈는 처음에 무엇으로 만들어진 "모형"일까? 그리고 뼈는 어느 부분에서 길어질까?',
  hint:'대부분의 뼈는 연골 모형이 뼈로 바뀌며 만들어진다.',
  title:'골화와 성장 (Ossification & growth)',
  body:`<ul><li><b>Intramembranous ossification</b>: 간엽 조직에서 바로 뼈가 됨. 머리뼈의 납작한 뼈, 아래턱뼈, 빗장뼈(대부분).</li>
<li><b>Endochondral ossification</b>: 대부분의 뼈. <b>hyaline cartilage 모형</b> → diaphysis에 <b>primary ossification center</b>(태아기) → epiphysis에 <b>secondary ossification center</b>(대개 출생 후) → 둘 사이에 epiphyseal plate가 남음.</li>
<li><b>길이 성장</b>: epiphyseal plate에서 연골세포가 분열해 쌓이고(epiphysis 쪽), diaphysis 쪽에서는 연골이 뼈로 대체된다. 판 안의 구역: resting → proliferation → hypertrophy → calcification → ossification.</li>
<li>성장이 끝나면 판이 뼈로 바뀌어 <b>epiphyseal line</b>이 된다(대개 10대 후반~20대 초, 뼈와 성별에 따라 다름).</li>
<li><b>굵기 성장</b>: periosteum 아래에 뼈가 덧쌓이는 appositional growth.</li></ul>`},
 {q:'혈액에 칼슘이 부족해지면 몸은 그 칼슘을 어디서 가져올까?',
  hint:'뼈는 몸의 칼슘 창고다.',
  title:'재형성과 칼슘 조절 (Remodeling & Ca²⁺ homeostasis)',
  body:`<ul><li>뼈는 평생 osteoclast가 허물고 osteoblast가 다시 짓는 <b>remodeling</b>을 한다. 많이 쓰는 방향으로 뼈가 강해진다(<b>Wolff's law</b>).</li>
<li><b>PTH (parathyroid hormone)</b>: 혈중 Ca²⁺가 낮으면 분비 → osteoclast 활동 증가(뼈에서 Ca²⁺ 방출), 신장의 Ca²⁺ 재흡수 증가, <b>calcitriol</b>(활성 vitamin D) 생성 촉진 → 장의 Ca²⁺ 흡수 증가. 결과: 혈중 Ca²⁺ ↑.</li>
<li><b>Calcitonin</b>(갑상샘): 혈중 Ca²⁺가 높을 때 osteoclast를 억제 → 혈중 Ca²⁺ ↓ (성인에서는 역할이 작다고 알려짐).</li>
<li>골절 치유: 혈종(hematoma) → 섬유연골 가골(fibrocartilaginous callus) → 뼈 가골(bony callus) → 재형성.</li></ul>`}
],
solve:`<ol>
<li>대부분의 뼈는 <b>endochondral ossification</b>으로 만들어진다. 갓난아기의 넓적다리뼈 머리(femoral head)는 아직 대부분 <b>hyaline cartilage</b>이고, 뼈가 되는 secondary ossification center는 생후 몇 달에 걸쳐 나타나 커진다.</li>
<li>연골은 무기질이 적어 소리가 지나가므로, 초음파로 연골 상태의 대퇴골두와 골반의 절구(acetabulum)가 어떻게 맞물려 있는지 볼 수 있다. 엑스레이는 연골을 잘 보여 주지 못한다. 반대로 골화가 진행되어 뼈가 커지면 소리가 막혀 초음파로 보기 어려워지고 엑스레이가 더 쓸모 있어진다.</li>
<li>15세의 어두운 가로선은 대개 <b>epiphyseal plate(성장판)</b>다. 무기질이 적은 연골이라 엑스레이에서 어둡게 보이는 정상 구조이며, 성장이 끝나는 10대 후반~20대 초에 뼈로 바뀌어 <b>epiphyseal line</b>이 된다. 골절인지는 판의 위치·모양과 반대쪽 비교 등으로 의사가 판단한다.</li>
</ol>`,
sono:`<p>소아 초음파에서는 "아직 연골인 부분"이 창(window) 역할을 합니다. 고관절 초음파, 그리고 열려 있는 숫구멍(fontanelle)을 통한 신생아 뇌 초음파(11단원)가 대표적입니다.</p>`,
quiz:[
 {q:'뼈를 녹여 흡수하는 세포는?',o:['Osteoblast','Osteocyte','Osteoclast','Osteogenic cell'],a:2,e:'-clast = 부수는 세포. Osteoclast가 bone resorption을 한다.'},
 {q:'Central canal, concentric lamellae, lacunae로 이루어진 단위는?',o:['Trabecula','Osteon','Epiphyseal plate','Periosteum'],a:1,e:'Compact bone의 기본 단위 osteon(Haversian system).'},
 {q:'머리뼈의 납작한 뼈와 빗장뼈가 주로 만들어지는 방식은?',o:['Endochondral ossification','Intramembranous ossification','Appositional growth','Remodeling'],a:1,e:'간엽 조직에서 직접 뼈가 되는 intramembranous ossification.'},
 {q:'긴뼈의 길이 성장이 일어나는 곳은?',o:['Medullary cavity','Periosteum','Epiphyseal plate','Articular cartilage'],a:2,e:'Epiphyseal plate(성장판)에서 연골이 자라고 뼈로 대체되며 길어진다.'},
 {q:'혈중 칼슘 농도를 높이는 호르몬은?',o:['Calcitonin','PTH','Insulin','Glucagon'],a:1,e:'PTH는 뼈, 신장, 장(calcitriol)을 통해 혈중 Ca²⁺를 올린다.'}
],
terms:[['뼈몸통 / 뼈끝 / 뼈몸통끝','diaphysis / epiphysis / metaphysis',''],['성장판 / 성장선','epiphyseal plate / epiphyseal line',''],['골막 / 뼈속막','periosteum / endosteum',''],['골수강','medullary cavity',''],['뼈단위','osteon (Haversian system)',''],['뼈잔기둥','trabeculae',''],['뼈모세포 / 뼈세포 / 뼈파괴세포','osteoblast / osteocyte / osteoclast',''],['막속뼈되기 / 연골속뼈되기','intramembranous / endochondral ossification',''],['부갑상샘호르몬','parathyroid hormone (PTH)',''],['발달성 고관절 이형성증','developmental dysplasia of the hip (DDH)','']],
check:['대퇴골두의 secondary ossification center가 나타나는 시기와, 고관절 초음파 대신 엑스레이를 쓰기 시작하는 나이(흔히 생후 4~6개월 전후로 소개됨)는 (확인 필요)','성장판이 닫히는 나이는 뼈와 성별, 개인에 따라 차이가 큽니다 (확인 필요)']
},

/* ---------------- 8 ---------------- */
{
id:'u08', no:8, title:'골격과 관절', en:'The Skeleton & Joints', topic:'Skeletal system (skeleton, articulations)',
problem:{
 title:'무릎 뒤의 물주머니',
 scene:`<p>60대 환자가 왼쪽 종아리가 붓고 아프다며 왔습니다. 의뢰서는 <b>"L leg swelling, r/o DVT"</b>(다리 정맥 혈전 여부 확인). 정맥에는 혈전이 보이지 않았는데, 무릎 뒤 오목한 곳(오금)에 액체가 든 주머니가 보입니다.</p><p>선배: "Baker's cyst 같네. 무릎 관절이랑 이어져 있을 수도 있어. 이 환자는 무릎 관절염이 있다고 했지?"</p>`,
 mission:'무릎이 어떤 종류의 관절이며 그 안에 어떤 구조(관절강, 활막, 활액, 연골, 반달연골, 인대, 윤활주머니)가 있는지 설명하고, 무릎 뒤에 액체 주머니가 생길 수 있는 이유를 말하라.'
},
guess:'힌트: 관절은 모두 똑같이 움직일까? 관절 안의 액체는 누가 만들까? 무릎 뒤에는 무엇이 지나갈까?',
tools:[
 ['골격의 구성 (axial & appendicular skeleton)','뼈 206개를 큰 묶음으로 나누는 법.'],
 ['관절의 분류 (joint classification)','구조와 움직임 정도로 나누기.'],
 ['윤활관절의 구조 (synovial joint)','관절주머니, 활막, 활액, 윤활주머니.'],
 ['무릎과 움직임 용어 (knee & movements)','반달연골, 십자인대, 곁인대, 오금의 구조, 굽힘·폄 등.']
],
steps:[
 {q:'성인의 뼈는 대략 몇 개이고, 몸의 "중심축"과 "팔다리"로 어떻게 나눌까?',
  hint:'머리, 척추, 가슴우리 = 축. 어깨와 골반의 띠 + 팔다리 = 매달린 부분.',
  title:'골격의 구성',
  body:`<p>성인 뼈는 보통 <b>206개</b>입니다.</p>
<div class="tbl"><table><tr><th>Axial skeleton (80)</th><th>Appendicular skeleton (126)</th></tr>
<tr><td>머리뼈(skull) 22, 목뿔뼈(hyoid) 1, 귓속뼈(auditory ossicles) 6, 척주(vertebral column) 26, 가슴우리(thoracic cage: 복장뼈 + 갈비뼈 24) 25</td><td>팔이음뼈(pectoral girdle: 빗장뼈·어깨뼈 각 2) 4, 팔 60, 골반이음뼈(hip bones) 2, 다리 60</td></tr></table></div>
<p>척추뼈: <b>목 7(C1–C7), 등 12(T1–T12), 허리 5(L1–L5)</b>, 엉치뼈(sacrum, 5개가 붙음), 꼬리뼈(coccyx, 3~5개가 붙음).</p>
<p>모양에 따른 분류: long, short, flat, irregular, <b>sesamoid</b>(힘줄 안에 생긴 뼈, 예: 무릎뼈 patella).</p>`},
 {q:'머리뼈 사이의 이음새, 치골결합, 어깨 관절은 움직이는 정도가 다르다. 왜 다를까?',
  hint:'무엇으로 이어져 있는지(구조)가 얼마나 움직이는지(기능)를 정한다.',
  title:'관절의 분류 (Joint classification)',
  body:`<div class="tbl"><table><tr><th>구조적 분류</th><th>예</th><th>기능적 분류</th></tr>
<tr><td><b>Fibrous</b> (섬유성 결합조직)</td><td>suture(머리뼈 봉합), syndesmosis(정강·종아리뼈 사이), gomphosis(치아)</td><td>대개 synarthrosis(못 움직임) ~ 약간</td></tr>
<tr><td><b>Cartilaginous</b> (연골)</td><td>synchondrosis(성장판), symphysis(치골결합, 추간판)</td><td>synarthrosis 또는 amphiarthrosis(약간)</td></tr>
<tr><td><b>Synovial</b> (관절강이 있음)</td><td>어깨, 팔꿈치, 엉덩이, 무릎</td><td><b>diarthrosis</b>(자유롭게)</td></tr></table></div>`},
 {q:'뼈끼리 직접 닿으면 닳아 버릴 텐데, 자유롭게 움직이는 관절은 어떻게 매끄럽게 움직일까?',
  hint:'매끈한 연골 + 미끄러운 액체 + 그 액체를 가두는 주머니.',
  title:'윤활관절의 구조 (Synovial joint)',
  body:`<ul><li><b>Articular cartilage</b>(hyaline): 뼈끝을 덮는 매끈한 면.</li>
<li><b>Joint (articular) capsule</b>: 바깥 섬유층 + 안쪽 <b>synovial membrane</b>(활막).</li>
<li><b>Joint cavity</b>와 <b>synovial fluid</b>: 활막이 만드는 끈적한 액체. 마찰을 줄이고 혈관 없는 연골에 영양을 준다.</li>
<li><b>Ligament</b>: 뼈와 뼈를 잇는 dense regular CT.</li>
<li><b>Articular disc / meniscus</b>: 일부 관절의 fibrocartilage 쿠션.</li>
<li><b>Bursa</b>: synovial fluid가 든 납작한 주머니. 힘줄·피부와 뼈 사이의 마찰을 줄임. 힘줄을 감싼 긴 bursa는 <b>tendon sheath</b>.</li></ul>
<p>모양에 따른 종류: plane, <b>hinge</b>(팔꿈치), pivot(C1–C2), condylar, saddle(엄지 손목손허리), <b>ball-and-socket</b>(어깨, 엉덩이).</p>`},
 {q:'무릎은 앞뒤로만 굽혀지는 경첩 같지만 그보다 복잡하다. 무릎을 안정시키는 구조는 무엇이고, 무릎 뒤 오금에는 무엇이 지나갈까?',
  hint:'십자 모양으로 교차하는 인대 두 개, 양옆의 인대 두 개, C자 모양의 연골 두 개.',
  title:'무릎과 움직임 용어 (Knee & movements)',
  body:`<ul><li>무릎 = 넙다리-정강 관절(tibiofemoral, 변형된 hinge) + 넙다리-무릎뼈 관절(patellofemoral).</li>
<li><b>Medial / lateral meniscus</b>: fibrocartilage 쿠션.</li>
<li><b>ACL</b>(anterior cruciate ligament): 정강뼈가 넙다리뼈에 대해 <b>앞으로</b> 밀리는 것을 막음. <b>PCL</b>: 뒤로 밀리는 것을 막음.</li>
<li><b>MCL</b>(tibial collateral), <b>LCL</b>(fibular collateral): 옆으로 꺾이는 것을 막음.</li>
<li>여러 개의 bursa가 무릎 주위에 있다. 오금(<b>popliteal fossa</b>)에는 popliteal artery와 vein, 정강신경과 온종아리신경이 지나간다.</li></ul>
<p><b>움직임 용어</b>: flexion/extension(굽힘/폄), abduction/adduction(벌림/모음), rotation, circumduction, pronation/supination(아래팔 엎침/뒤침), dorsiflexion/plantar flexion(발등/발바닥 굽힘), inversion/eversion(발 안쪽/바깥쪽 들림).</p>`}
],
solve:`<ol>
<li>무릎은 관절강이 있는 <b>synovial joint</b>이고 기능적으로 <b>diarthrosis</b>, 모양으로는 변형된 hinge 관절이다.</li>
<li>관절 안에는 articular cartilage, 활막(synovial membrane)이 만드는 synovial fluid, fibrocartilage인 medial/lateral meniscus, 안쪽의 ACL·PCL, 바깥의 MCL·LCL이 있고, 주위에 여러 bursa가 있다.</li>
<li>관절염 등으로 관절액이 늘면(effusion), 그 액체가 관절과 통해 있을 수 있는 무릎 뒤 안쪽의 bursa(장딴지근 안쪽갈래와 반막근 힘줄 사이)로 밀려 들어가 부풀 수 있다. 이것이 <b>popliteal (Baker's) cyst</b>다.</li>
<li>오금에는 popliteal vein이 함께 지나가므로, 다리가 붓고 아파 DVT 검사를 하다가 발견되곤 한다. 정체를 판단하는 것은 의사의 몫이다.</li>
</ol>`,
sono:`<p>관절과 그 주변 구조(힘줄, 인대, bursa, 관절액)는 MSK 초음파의 주 대상입니다. "이 액체 주머니는 어느 막 안에 있나, 관절과 통하나"를 묻는 방식은 2단원의 장막 개념과 같은 생각입니다.</p>`,
quiz:[
 {q:'다음 중 axial skeleton에 속하는 것은?',o:['Scapula','Clavicle','Vertebral column','Hip bone'],a:2,e:'척주는 axial. 어깨뼈, 빗장뼈, 볼기뼈(hip bone)는 appendicular.'},
 {q:'치골결합(pubic symphysis)의 구조적·기능적 분류는?',o:['Fibrous, synarthrosis','Cartilaginous, amphiarthrosis','Synovial, diarthrosis','Fibrous, diarthrosis'],a:1,e:'Fibrocartilage로 이어진 symphysis = cartilaginous, 약간 움직이는 amphiarthrosis.'},
 {q:'Synovial fluid를 만드는 구조는?',o:['Articular cartilage','Synovial membrane','Meniscus','Ligament'],a:1,e:'관절주머니 안쪽의 synovial membrane이 활액을 만든다.'},
 {q:'ACL이 막는 움직임은?',o:['정강뼈가 넙다리뼈에 대해 앞으로 밀림','정강뼈가 뒤로 밀림','무릎이 안쪽으로 꺾임','무릎뼈가 위로 빠짐'],a:0,e:'ACL은 tibia의 anterior displacement를 막는다.'},
 {q:'허리뼈(lumbar vertebrae)의 수는?',o:['5','7','12','4'],a:0,e:'목 7, 등 12, 허리 5.'}
],
terms:[['몸통뼈대 / 팔다리뼈대','axial / appendicular skeleton',''],['척주','vertebral column',''],['섬유관절 / 연골관절 / 윤활관절','fibrous / cartilaginous / synovial joint',''],['못움직관절 / 반관절 / 가동관절','synarthrosis / amphiarthrosis / diarthrosis',''],['활막 / 활액','synovial membrane / synovial fluid',''],['윤활주머니','bursa',''],['반달연골','meniscus',''],['앞·뒤십자인대','ACL / PCL',''],['오금','popliteal fossa',''],['오금 물혹','popliteal (Baker’s) cyst','']],
check:['Baker\'s cyst의 위치(장딴지근 안쪽갈래와 반막근 사이)와 관절과의 연결 빈도는 영상의학 자료로 (확인 필요)','뼈의 개수(206개)는 성인 기준의 표준 수치이며 개인차(종자뼈 등)가 있습니다']
},

/* ---------------- 9 ---------------- */
{
id:'u09', no:9, title:'근육계', en:'Muscular System', topic:'Muscular system',
problem:{
 title:'팔을 옆으로 못 드는 페인트공',
 scene:`<p>50대 페인트공 환자가 팔을 옆으로 들어 올릴 때 어깨가 아프고 힘이 빠진다고 합니다. 의뢰서: <b>"R shoulder pain, r/o rotator cuff tear"</b>.</p><p>선배: "회전근개 네 개를 차례로 볼 거야. 어느 힘줄이 어디 붙는지 모르면 프로브를 어디 둘지 모르지."</p>`,
 mission:'회전근개(rotator cuff) 네 근육의 이름, 붙는 곳, 작용을 말하고, 팔을 옆으로 드는 힘이 근육 섬유 안에서 어떻게 만들어지는지 신경 신호부터 순서대로 설명하라.'
},
guess:'힌트: 근육은 어떻게 뼈를 움직일까? 근육 세포 안에서 "짧아지는" 것은 정확히 무엇일까? 신경은 근육에 어떤 신호를 줄까?',
tools:[
 ['근육의 구성 단계 (muscle organization)','근육 → 근육다발 → 근섬유 → 근원섬유 → 미세섬유, 그리고 힘줄.'],
 ['근육원섬유마디 (sarcomere)','수축의 최소 단위.'],
 ['신경근접합부와 흥분-수축 연결 (NMJ & E-C coupling)','신경 신호가 칼슘 방출로 바뀌는 과정.'],
 ['미세섬유 활주 (sliding filament)','myosin 머리가 actin을 당기는 순환.'],
 ['회전근개 (rotator cuff)','어깨 관절을 붙잡는 네 근육.']
],
steps:[
 {q:'근육 덩어리를 자르고 또 잘라 들어가면 어떤 단위들이 차례로 나올까? 근육은 뼈에 어떻게 붙을까?',
  hint:'전선 다발 속의 작은 전선 다발, 그 속의 한 가닥을 떠올려 보자.',
  title:'근육의 구성 단계',
  body:`<ul><li>근육(<b>epimysium</b>으로 쌈) → 근육다발 fascicle(<b>perimysium</b>) → 근섬유 = 근육세포 muscle fiber(<b>endomysium</b>) → myofibril → myofilament(actin, myosin).</li>
<li>세 겹의 결합조직 막이 근육 끝에서 모여 <b>tendon</b>이 되고, 뼈의 periosteum에 붙는다.</li>
<li><b>Origin</b>: 잘 움직이지 않는 쪽 붙는 곳, <b>insertion</b>: 움직이는 쪽. 주된 작용 근육은 <b>agonist (prime mover)</b>, 반대 작용은 <b>antagonist</b>, 돕는 근육은 <b>synergist</b>.</li></ul>`},
 {q:'골격근을 현미경으로 보면 가로 줄무늬가 있다. 이 줄무늬는 무엇이 반복된 것일까?',
  hint:'두꺼운 실과 가는 실이 겹친 부분과 안 겹친 부분.',
  title:'근육원섬유마디 (Sarcomere)',
  body:`<ul><li><b>Sarcomere</b> = Z disc에서 다음 Z disc까지. 수축의 기능 단위.</li>
<li>Thin filament = <b>actin</b> + 조절 단백질 <b>tropomyosin</b>, <b>troponin</b>. Thick filament = <b>myosin</b>(머리가 있음).</li>
<li><b>A band</b>(어두움): thick filament 전체 길이. <b>I band</b>(밝음): thin filament만 있는 부분. <b>H zone</b>: thick만 있는 가운데. 가운데 선은 <b>M line</b>.</li>
<li>근섬유의 세포막 = <b>sarcolemma</b>, 세포막이 안으로 파고든 관 = <b>T-tubule</b>, Ca²⁺ 창고 = <b>sarcoplasmic reticulum (SR)</b>.</li></ul>`},
 {q:'뇌가 "팔을 들어"라고 하면, 그 신호는 근육 세포 안에서 무엇으로 바뀌어야 할까?',
  hint:'칼슘이 열쇠다.',
  title:'신경근접합부와 흥분-수축 연결',
  body:`<ol><li>운동신경세포(motor neuron)의 활동전위가 축삭 끝에 도착.</li>
<li><b>Neuromuscular junction (NMJ)</b>에서 <b>acetylcholine (ACh)</b> 분비 → 근섬유의 motor end plate 수용체에 결합.</li>
<li>근섬유에 활동전위 발생 → sarcolemma와 <b>T-tubule</b>을 따라 퍼짐.</li>
<li><b>SR</b>이 Ca²⁺를 방출.</li>
<li>Ca²⁺가 <b>troponin</b>에 결합 → tropomyosin이 비켜나며 actin의 myosin 결합 자리가 드러남.</li></ol>
<p>ACh는 acetylcholinesterase가 곧 분해한다. 운동신경세포 하나와 그것이 지배하는 근섬유 전체를 <b>motor unit</b>이라 하며, 더 많은 motor unit이 동원될수록 힘이 세진다.</p>`},
 {q:'근육이 짧아질 때 actin과 myosin 실 자체가 짧아질까?',
  hint:'노 젓기처럼 myosin 머리가 actin을 붙잡고 당긴 뒤 놓는다.',
  title:'미세섬유 활주 (Sliding filament & cross-bridge cycle)',
  body:`<ol><li>ATP를 분해해 힘을 얻은 myosin 머리가 actin에 결합(<b>cross-bridge</b>).</li>
<li><b>Power stroke</b>: 머리가 꺾이며 thin filament를 M line 쪽으로 당김.</li>
<li>새 ATP가 붙으면 myosin이 actin에서 떨어짐.</li>
<li>ATP 분해로 머리가 다시 젖혀져 다음 순환 준비.</li></ol>
<p>실은 짧아지지 않고 <b>미끄러져 겹칠 뿐</b>이다. 그래서 수축하면 <b>I band와 H zone은 좁아지고 A band 길이는 그대로</b>다. 이완하려면 Ca²⁺를 SR로 다시 펌프질해야 하며 여기에도 ATP가 든다. 사후에 ATP가 없어 myosin이 떨어지지 못하는 상태가 <b>rigor mortis</b>다.</p>`},
 {q:'어깨 관절은 공(위팔뼈 머리)이 아주 얕은 접시(관절오목)에 놓인 구조다. 무엇이 공을 접시에 붙잡아 둘까?',
  hint:'S-I-T-S.',
  title:'회전근개 (Rotator cuff: SITS)',
  body:`<div class="tbl"><table><tr><th>근육</th><th>Origin</th><th>Insertion</th><th>주 작용</th></tr>
<tr><td><b>S</b>upraspinatus</td><td>어깨뼈 가시위오목</td><td>위팔뼈 <b>greater tubercle</b></td><td>abduction 시작(초기)</td></tr>
<tr><td><b>I</b>nfraspinatus</td><td>가시아래오목</td><td>greater tubercle</td><td>lateral rotation</td></tr>
<tr><td><b>T</b>eres minor</td><td>어깨뼈 가쪽모서리</td><td>greater tubercle</td><td>lateral rotation</td></tr>
<tr><td><b>S</b>ubscapularis</td><td>어깨밑오목(앞면)</td><td>위팔뼈 <b>lesser tubercle</b></td><td>medial rotation</td></tr></table></div>
<p>네 힘줄이 위팔뼈 머리를 감싸 얕은 <b>glenohumeral joint</b>(ball-and-socket)를 안정시킨다. 팔을 옆으로 드는 주된 근육은 <b>deltoid</b>이며, supraspinatus가 처음 움직임을 돕는다. Supraspinatus 힘줄은 견봉(acromion) 아래 좁은 공간을 지나 눌리거나 닳기 쉬운 곳으로 알려져 있다.</p>`}
],
solve:`<ol>
<li><b>회전근개</b>: supraspinatus, infraspinatus, teres minor(이 셋은 greater tubercle), subscapularis(lesser tubercle). 각각 abduction 초기, lateral rotation, lateral rotation, medial rotation을 맡고 함께 어깨 관절을 안정시킨다. 팔을 옆으로 드는 문제이니 supraspinatus 힘줄을 특히 꼼꼼히 봐야 한다.</li>
<li><b>힘이 만들어지는 순서</b>: 운동신경 활동전위 → NMJ에서 ACh 분비 → 근섬유 활동전위가 sarcolemma와 T-tubule로 퍼짐 → SR에서 Ca²⁺ 방출 → Ca²⁺가 troponin에 결합해 tropomyosin이 비켜남 → myosin 머리가 actin에 붙어 power stroke → sarcomere가 짧아짐 → 근섬유가 짧아지고 힘줄이 위팔뼈를 당김.</li>
<li>힘줄이 찢어지면 근육이 수축해도 힘이 뼈에 전해지지 않아 "힘이 빠지는" 증상이 생길 수 있다.</li>
</ol>`,
sono:`<p>어깨 초음파는 각 힘줄의 붙는 곳(greater/lesser tubercle)과 근육이 시작되는 오목을 지도로 삼아 프로브 위치를 정합니다. 5단원의 anisotropy도 여기서 그대로 문제가 됩니다.</p>`,
quiz:[
 {q:'근수축의 기능 단위는?',o:['Myofibril','Sarcomere','Fascicle','Motor unit'],a:1,e:'Z disc 사이의 sarcomere가 짧아지며 수축이 일어난다.'},
 {q:'근수축을 시작시키기 위해 Ca²⁺가 결합하는 단백질은?',o:['Myosin','Actin','Troponin','Tropomyosin'],a:2,e:'Ca²⁺ + troponin → tropomyosin 이동 → actin 결합 자리 노출.'},
 {q:'근수축 중 길이가 그대로인 것은?',o:['I band','H zone','A band','Sarcomere'],a:2,e:'A band는 thick filament 길이 그대로라 변하지 않는다. I band와 H zone은 좁아진다.'},
 {q:'회전근개 중 lesser tubercle에 붙는 근육은?',o:['Supraspinatus','Infraspinatus','Teres minor','Subscapularis'],a:3,e:'Subscapularis만 lesser tubercle, 나머지 셋은 greater tubercle.'},
 {q:'신경근접합부에서 분비되는 신경전달물질은?',o:['Norepinephrine','Acetylcholine','Dopamine','GABA'],a:1,e:'골격근 NMJ의 신경전달물질은 acetylcholine.'}
],
terms:[['근육바깥막 / 근육다발막 / 근육속막','epimysium / perimysium / endomysium',''],['근육다발','fascicle',''],['근육원섬유','myofibril',''],['근육원섬유마디','sarcomere',''],['근육세포막 / 근소포체','sarcolemma / sarcoplasmic reticulum',''],['가로세관','T-tubule',''],['신경근접합부','neuromuscular junction',''],['운동단위','motor unit',''],['회전근개','rotator cuff',''],['큰결절 / 작은결절','greater / lesser tubercle','']],
check:['Supraspinatus가 abduction 초기 몇 도까지를 주로 맡는지(교재마다 약 15도 등으로 다르게 소개)는 (확인 필요)']
}
);
