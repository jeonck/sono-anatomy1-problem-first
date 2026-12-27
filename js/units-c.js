window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 10 ---------------- */
{
id:'u10', no:10, title:'신경 조직과 활동전위', en:'Nervous Tissue & the Action Potential', topic:'Nervous system (nervous tissue)',
problem:{
 title:'주사 한 번에 팔이 조용해졌다',
 scene:`<p>수술 전 처치실. 마취과 의사가 초음파로 목 아래쪽의 신경 다발을 찾고, 바늘로 그 옆에 국소마취제(local anesthetic, 예: lidocaine 계열)를 넣습니다. 몇 분 뒤 환자는 팔의 감각이 사라졌다고 말합니다.</p><p>당신은 초음파 기계를 조작하며 보조했습니다. 화면 속 신경은 잘린 면에서 작은 점들이 모인 벌집 같았습니다.</p>`,
 mission:'신경세포가 신호를 만들고 전달하는 과정을 이온의 이동으로 설명하고, 국소마취제가 그 과정의 어느 단계를 막는지, 그리고 수초(myelin)가 왜 신호를 빠르게 하는지 말하라.'
},
guess:'힌트: 신경 신호는 전선 속 전자일까, 막을 넘나드는 이온일까? 감각이 "사라진" 것은 신호가 만들어지지 않은 걸까, 전달되지 않은 걸까?',
tools:[
 ['신경계의 구성과 뉴런의 구조 (organization & neuron)','CNS와 PNS, 뉴런의 각 부분.'],
 ['신경아교세포와 신경의 구조 (neuroglia & nerve)','수초를 만드는 세포와, 신경 다발의 포장 구조.'],
 ['안정막전위 (resting membrane potential)','신호가 없을 때 막 안팎의 전기 차이.'],
 ['활동전위 (action potential)','Na⁺와 K⁺ 통로가 차례로 열리며 생기는 신호.'],
 ['전도와 시냅스 (propagation & synapse)','신호가 축삭을 따라 가고 다음 세포로 넘어가는 방식.']
],
steps:[
 {q:'신경계를 "중앙 처리 장치"와 "케이블"로 나눈다면? 뉴런 한 개는 어떤 부분으로 이루어졌을까?',
  hint:'받는 쪽, 몸체, 보내는 긴 줄, 끝.',
  title:'신경계의 구성과 뉴런',
  body:`<ul><li><b>CNS</b>(central): 뇌, 척수. <b>PNS</b>(peripheral): 뇌신경, 척수신경, 신경절(ganglia).</li>
<li>방향: <b>sensory (afferent)</b> = 몸 → CNS, <b>motor (efferent)</b> = CNS → 근육·샘. 운동은 다시 somatic(골격근)과 autonomic(심장근, 민무늬근, 샘)으로 나뉜다(12단원).</li>
<li>뉴런: <b>dendrite</b>(신호 받음) → <b>cell body (soma)</b> → <b>axon hillock</b>(활동전위가 시작되는 곳) → <b>axon</b> → <b>axon terminal</b>(신경전달물질 분비).</li>
<li>모양: multipolar(대부분, 운동뉴런), bipolar(망막 등), unipolar/pseudounipolar(대부분의 감각뉴런).</li></ul>`},
 {q:'뉴런만으로 신경계가 돌아갈까? 그리고 초음파에서 본 신경의 "벌집" 모양은 무엇일까?',
  hint:'근육을 싸는 막 세 겹을 떠올려 보자(9단원). 신경도 비슷하다.',
  title:'신경아교세포와 신경의 구조',
  body:`<div class="tbl"><table><tr><th>위치</th><th>세포</th><th>역할</th></tr>
<tr><td rowspan="4">CNS</td><td>Astrocyte</td><td>뉴런 지지, blood-brain barrier 형성 돕기</td></tr>
<tr><td><b>Oligodendrocyte</b></td><td>CNS의 <b>myelin</b> 형성</td></tr>
<tr><td>Microglia</td><td>면역(식세포)</td></tr>
<tr><td>Ependymal cell</td><td>뇌실 안쪽을 덮고 뇌척수액 생성에 관여</td></tr>
<tr><td rowspan="2">PNS</td><td><b>Schwann cell</b></td><td>PNS의 <b>myelin</b> 형성</td></tr>
<tr><td>Satellite cell</td><td>신경절의 뉴런 세포체 지지</td></tr></table></div>
<p><b>신경(nerve)</b>은 PNS에서 축삭들이 모인 다발이다. 축삭 하나는 <b>endoneurium</b>, 다발(fascicle)은 <b>perineurium</b>, 신경 전체는 <b>epineurium</b>으로 싼다. 잘린 면에서 fascicle들이 작은 점들로 모여 보이는 것이 초음파의 벌집 모양이다.</p>`},
 {q:'아무 신호가 없을 때도 뉴런 막 안쪽은 바깥보다 전기적으로 음(−)이다. 왜 그럴까?',
  hint:'4단원의 Na⁺/K⁺ pump와 K⁺가 새어 나가는 통로.',
  title:'안정막전위 (Resting membrane potential)',
  body:`<ul><li>뉴런의 안정막전위는 약 <b>−70 mV</b>(안쪽이 음).</li>
<li>Na⁺/K⁺ pump가 밖에 Na⁺, 안에 K⁺가 많은 상태를 만든다.</li>
<li>쉬고 있을 때는 <b>K⁺ leak channel</b>이 많이 열려 있어 양전하인 K⁺가 밖으로 새어 나가고, 안에는 밖으로 나갈 수 없는 음전하 단백질이 남아 안쪽이 음이 된다.</li></ul>`},
 {q:'자극이 충분히 세면 뉴런은 "켜진다". 그 순간 막에서 어떤 이온이 어느 방향으로 움직일까?',
  hint:'먼저 Na⁺가 들어오고, 다음에 K⁺가 나간다.',
  title:'활동전위 (Action potential)',
  body:`<ol><li>자극으로 막이 조금 덜 음이 됨(depolarization 시작).</li>
<li><b>Threshold</b>(약 −55 mV)에 도달하면 <b>voltage-gated Na⁺ channel</b>이 열려 Na⁺가 쏟아져 들어옴 → 막전위가 약 +30 mV까지 올라감(<b>depolarization</b>).</li>
<li>Na⁺ 통로가 닫히고(inactivation) <b>voltage-gated K⁺ channel</b>이 열려 K⁺가 나감 → <b>repolarization</b>.</li>
<li>K⁺가 조금 더 나가 잠깐 안정막전위보다 더 음이 됨(<b>hyperpolarization</b>) → 다시 안정 상태로.</li></ol>
<p>Threshold를 넘으면 늘 같은 크기로 생긴다(<b>all-or-none</b>). 직후 잠시 새 활동전위가 생기지 않는 시기가 <b>refractory period</b>다.</p>
<p><b>국소마취제</b>는 주로 <b>voltage-gated Na⁺ channel을 막아</b> 2단계를 일어나지 못하게 한다. 그래서 그 신경에서는 신호가 만들어지거나 전해지지 못한다.</p>`},
 {q:'같은 길이의 축삭인데 어떤 것은 신호가 훨씬 빨리 간다. 무엇이 다를까? 그리고 신호는 다음 세포로 어떻게 넘어갈까?',
  hint:'절연 테이프를 감은 전선이 마디마디만 드러나 있다면?',
  title:'전도와 시냅스 (Propagation & synapse)',
  body:`<ul><li><b>Unmyelinated axon</b>: 막을 따라 한 칸씩 차례로 활동전위가 생김(continuous conduction), 느림.</li>
<li><b>Myelinated axon</b>: 수초가 감싼 부분은 이온이 거의 드나들지 않고, 수초 사이의 틈 <b>node of Ranvier</b>에서만 활동전위가 생겨 마디에서 마디로 건너뛴다(<b>saltatory conduction</b>), 빠름. 축삭이 굵을수록 더 빠르다.</li>
<li>수초가 손상되면(demyelination) 전도가 느려지거나 끊긴다. 예: CNS의 multiple sclerosis.</li></ul>
<p><b>Chemical synapse</b>: 활동전위가 축삭 끝에 도착 → voltage-gated <b>Ca²⁺</b> channel이 열려 Ca²⁺ 유입 → 소포(vesicle)가 <b>neurotransmitter</b>를 틈(synaptic cleft)으로 분비 → 다음 세포의 수용체에 결합해 흥분(EPSP) 또는 억제(IPSP).</p>`}
],
solve:`<ol>
<li>쉴 때 뉴런 막은 약 −70 mV. 자극이 threshold를 넘으면 voltage-gated Na⁺ channel이 열려 Na⁺가 들어오고(탈분극), 이어 K⁺ channel이 열려 K⁺가 나가며(재분극) 활동전위가 생긴다. 이 변화가 축삭을 따라 이어지며 신호가 전해진다.</li>
<li>국소마취제는 voltage-gated Na⁺ channel을 막아 탈분극 단계를 막는다. 그 신경을 지나야 할 감각 신호가 CNS까지 가지 못하므로 팔의 감각이 사라진다.</li>
<li>수초가 있으면 node of Ranvier에서만 활동전위가 생겨 건너뛰듯 전도되므로(saltatory conduction) 빠르다.</li>
<li>초음파의 벌집 모양은 perineurium에 싸인 fascicle들이 epineurium 안에 모인 신경의 단면이다.</li>
</ol>`,
sono:`<p>초음파 유도 신경 차단(ultrasound-guided nerve block)에서 검사자는 신경, 혈관, 근막의 위치 관계를 화면에서 정확히 보여 줘야 합니다. 신경이 어떤 막으로 포장되어 있는지(endo-, peri-, epineurium) 알면 화면의 무늬가 해석됩니다.</p>`,
quiz:[
 {q:'PNS에서 myelin을 만드는 세포는?',o:['Oligodendrocyte','Schwann cell','Astrocyte','Microglia'],a:1,e:'PNS는 Schwann cell, CNS는 oligodendrocyte.'},
 {q:'뉴런의 안정막전위는 대략?',o:['+30 mV','0 mV','−70 mV','−120 mV'],a:2,e:'약 −70 mV.'},
 {q:'활동전위의 탈분극을 일으키는 것은?',o:['K⁺ 유출','Na⁺ 유입','Cl⁻ 유입','Ca²⁺ 유출'],a:1,e:'Voltage-gated Na⁺ channel이 열려 Na⁺가 들어온다.'},
 {q:'Saltatory conduction이 일어나는 곳은?',o:['수초 없는 축삭 전체','수초 있는 축삭의 node of Ranvier','dendrite','synaptic cleft'],a:1,e:'수초 사이의 node of Ranvier에서만 활동전위가 생겨 건너뛴다.'},
 {q:'축삭 끝에서 신경전달물질 분비를 직접 일으키는 이온 유입은?',o:['Na⁺','K⁺','Ca²⁺','Cl⁻'],a:2,e:'Voltage-gated Ca²⁺ channel로 들어온 Ca²⁺가 vesicle 분비를 일으킨다.'}
],
terms:[['중추신경계 / 말초신경계','CNS / PNS',''],['구심성 / 원심성','afferent / efferent',''],['가지돌기 / 축삭','dendrite / axon',''],['축삭둔덕','axon hillock',''],['신경아교세포','neuroglia',''],['슈반세포 / 희소돌기아교세포','Schwann cell / oligodendrocyte',''],['신경속막 / 신경다발막 / 신경바깥막','endoneurium / perineurium / epineurium',''],['안정막전위 / 활동전위','resting membrane potential / action potential',''],['역치','threshold',''],['도약전도','saltatory conduction',''],['랑비에 결절','node of Ranvier','']],
check:['막전위 수치(−70, −55, +30 mV)는 교과서의 대표값이며 세포마다 다릅니다','국소마취제의 작용은 표준 생리학 수준(Na⁺ 통로 차단)으로만 소개했습니다. 약물·용량은 이 교재의 범위가 아닙니다']
},

/* ---------------- 11 ---------------- */
{
id:'u11', no:11, title:'뇌와 척수', en:'Brain & Spinal Cord', topic:'Nervous system (CNS)',
problem:{
 title:'"막힌 곳이 어디쯤일까?"',
 scene:`<p>신생아 중환자실(NICU). 미숙아의 머리 꼭대기 앞쪽 말랑한 곳(앞숫구멍, anterior fontanelle)에 작은 프로브를 대고 뇌를 봅니다.</p><p>영상에서 양쪽 <b>lateral ventricle</b>이 크게 늘어나 있고, 가운데의 <b>third ventricle</b>도 커져 있습니다. 그런데 뒤쪽 아래의 <b>fourth ventricle</b>은 크기가 정상입니다.</p><p>의사: "뇌척수액 흐름을 따라가 보면 막힌 곳이 어디쯤인지 알 수 있지."</p>`,
 mission:'뇌척수액(CSF)이 어디서 만들어져 어떤 길로 흐르고 어디서 흡수되는지 설명하고, 이 소견에서 막힌 곳을 추정하라. 아기의 머리를 이 방법으로 볼 수 있는 이유도 말하라.'
},
guess:'힌트: 물길이 막히면 막힌 곳의 위쪽이 부푼다. 뇌실들은 어떤 순서로 이어져 있을까? 어른의 머리뼈와 아기의 머리뼈는 무엇이 다를까?',
tools:[
 ['뇌의 큰 구역 (brain regions)','대뇌, 사이뇌, 뇌줄기, 소뇌.'],
 ['뇌의 보호 (meninges)','뇌막 세 겹과 그 사이 공간.'],
 ['뇌실과 뇌척수액 (ventricles & CSF)','CSF의 생성, 흐름, 흡수.'],
 ['척수 (spinal cord)','척수의 길이, 단면 구조, 척수신경.'],
 ['숫구멍 (fontanelles)','아기 머리뼈의 아직 닫히지 않은 틈(7단원과 연결).']
],
steps:[
 {q:'뇌를 크게 네 부분으로 나눈다면? 숨쉬기와 심장 박동을 조절하는 곳은 어디일까?',
  hint:'가장 큰 부분, 그 아래 중계소, 척수로 이어지는 줄기, 뒤쪽 아래의 작은 뇌.',
  title:'뇌의 큰 구역',
  body:`<div class="tbl"><table><tr><th>구역</th><th>주요 부분과 기능</th></tr>
<tr><td><b>Cerebrum</b></td><td>좌우 반구, <b>corpus callosum</b>으로 연결. 겉의 회색질 cortex. 엽: frontal(운동, 계획), parietal(체감각), temporal(청각), occipital(시각), insula.</td></tr>
<tr><td><b>Diencephalon</b></td><td><b>thalamus</b>(감각 중계), <b>hypothalamus</b>(체온·갈증·호르몬 등 항상성)</td></tr>
<tr><td><b>Brainstem</b></td><td>midbrain, pons, <b>medulla oblongata</b>(호흡·심박·혈압 등 생명 중추)</td></tr>
<tr><td><b>Cerebellum</b></td><td>움직임의 조정과 균형</td></tr></table></div>
<p><b>Gray matter</b> = 뉴런 세포체가 모인 곳, <b>white matter</b> = 수초 있는 축삭 다발.</p>`},
 {q:'뇌는 머리뼈 안에서 어떻게 보호될까? 뼈와 뇌 사이에는 무엇이 있을까?',
  hint:'질긴 막, 거미줄 같은 막, 뇌에 딱 붙은 얇은 막.',
  title:'뇌막 (Meninges)',
  body:`<ul><li>바깥부터 <b>dura mater</b>(질김, 두 겹 사이에 정맥혈이 모이는 <b>dural venous sinus</b>), <b>arachnoid mater</b>, <b>pia mater</b>(뇌 표면에 붙음).</li>
<li>공간: epidural space(척수 쪽에서 뚜렷), subdural space, <b>subarachnoid space</b>(CSF가 흐름).</li>
<li>그 밖의 보호: 머리뼈, CSF의 완충, <b>blood-brain barrier</b>.</li></ul>`},
 {q:'뇌 속의 빈 방(뇌실)들은 서로 이어져 있다. 액체는 어디서 만들어져 어떤 순서로 흐를까?',
  hint:'양쪽 방 → 가운데 방 → 가는 수로 → 뒤쪽 방 → 뇌 바깥.',
  title:'뇌실과 뇌척수액 (Ventricles & CSF)',
  body:`<p><b>생성</b>: 각 뇌실의 <b>choroid plexus</b>(모세혈관 + ependymal cell)가 혈장을 걸러 CSF를 만든다.</p>
<p><b>흐름</b>: 2개의 <b>lateral ventricles</b> → <b>interventricular foramen</b>(Monro) → <b>third ventricle</b> → <b>cerebral aqueduct</b>(Sylvius) → <b>fourth ventricle</b> → median·lateral apertures → <b>subarachnoid space</b> (일부는 척수의 central canal로).</p>
<p><b>흡수</b>: <b>arachnoid granulations</b>(villi)를 통해 dural venous sinus(특히 superior sagittal sinus)의 정맥혈로.</p>
<p>교과서 대표값으로 성인 CSF 총량은 약 150 mL, 하루 생성량은 약 500 mL로 소개된다. 흐름이 막히거나 흡수가 줄어 CSF가 쌓이면 <b>hydrocephalus</b>. 뇌실 사이 통로가 막힌 경우를 noncommunicating(obstructive)이라 부른다.</p>`},
 {q:'척수는 척추관 끝까지 꽉 차 있을까? 요추천자(lumbar puncture)는 왜 허리 아래쪽에서 할까?',
  hint:'어른의 척수는 척추보다 짧다.',
  title:'척수 (Spinal cord)',
  body:`<ul><li>큰구멍(foramen magnum)에서 시작해 성인에서는 대략 <b>L1–L2</b> 높이에서 끝난다(<b>conus medullaris</b>). 그 아래로는 신경뿌리 다발인 <b>cauda equina</b>.</li>
<li>그래서 요추천자는 척수가 끝난 아래(보통 L3–L4 또는 L4–L5 사이)에서 한다.</li>
<li>단면: 가운데 나비 모양 <b>gray matter</b>(posterior horn = 감각, anterior horn = 운동), 바깥 <b>white matter</b>(올라가는 감각 tract, 내려가는 운동 tract).</li>
<li>척수신경 <b>31쌍</b>(12단원). 팔과 다리로 가는 신경이 나오는 곳은 굵어진다(cervical, lumbar enlargement).</li></ul>`},
 {q:'어른의 머리뼈는 소리를 거의 통과시키지 않는다. 아기의 머리에는 어떤 "창문"이 있을까?',
  hint:'7단원: 머리뼈의 납작한 뼈는 막속뼈되기로 만들어지고, 아기 때는 뼈 사이가 아직 닫히지 않았다.',
  title:'숫구멍 (Fontanelles)',
  body:`<ul><li>머리뼈의 납작한 뼈는 intramembranous ossification으로 자라며, 아기 때는 뼈 사이가 섬유막으로 된 틈으로 남아 있다. 이것이 <b>fontanelle</b>.</li>
<li>가장 큰 <b>anterior fontanelle</b>은 정수리 앞쪽에 있고, 가장 늦게(대개 생후 1년 반~2년 무렵) 닫힌다. <b>posterior fontanelle</b>은 훨씬 일찍 닫힌다.</li>
<li>뼈가 없는 이 틈은 소리를 통과시키는 <b>acoustic window</b>가 되어, 아기의 뇌를 초음파로 볼 수 있게 한다.</li></ul>`}
],
solve:`<ol>
<li>CSF는 choroid plexus에서 만들어져 lateral ventricles → interventricular foramen → third ventricle → cerebral aqueduct → fourth ventricle → subarachnoid space로 흐르고, arachnoid granulations를 통해 dural venous sinus로 흡수된다.</li>
<li>물길이 막히면 막힌 곳의 <b>위쪽</b> 뇌실만 커진다. lateral과 third ventricle은 커지고 fourth ventricle은 정상이므로, 막힌 곳은 third와 fourth ventricle 사이, 즉 <b>cerebral aqueduct</b> 부근으로 추정할 수 있다.</li>
<li>아기는 anterior fontanelle이 아직 열려 있어 뼈가 없는 창문으로 소리를 보낼 수 있다. 진단은 의사의 몫이고, 검사자는 각 뇌실의 크기와 모양을 정해진 단면에서 정확히 기록한다.</li>
</ol>`,
sono:`<p>신생아 뇌 초음파(neonatal head ultrasound)는 앞숫구멍을 통해 coronal과 sagittal 단면을 차례로 봅니다. 1단원의 단면 용어, 7단원의 골화, 이 단원의 뇌실 구조가 한 검사에 모두 쓰입니다.</p>`,
quiz:[
 {q:'뇌척수액을 만드는 구조는?',o:['Arachnoid granulation','Choroid plexus','Dura mater','Corpus callosum'],a:1,e:'뇌실의 choroid plexus가 CSF를 만든다. 흡수는 arachnoid granulation.'},
 {q:'Third ventricle과 fourth ventricle을 잇는 통로는?',o:['Interventricular foramen','Cerebral aqueduct','Central canal','Median aperture'],a:1,e:'Cerebral aqueduct(of Sylvius).'},
 {q:'뇌 표면에 바로 붙어 있는 가장 안쪽 뇌막은?',o:['Dura mater','Arachnoid mater','Pia mater','Periosteum'],a:2,e:'바깥부터 dura, arachnoid, pia.'},
 {q:'성인의 척수가 끝나는 대략의 높이는?',o:['C7','T12 위','L1–L2','S2'],a:2,e:'성인 척수는 대략 L1–L2에서 conus medullaris로 끝난다.'},
 {q:'호흡과 심박을 조절하는 생명 중추가 있는 곳은?',o:['Cerebellum','Medulla oblongata','Occipital lobe','Thalamus'],a:1,e:'뇌줄기의 medulla oblongata.'}
],
terms:[['대뇌 / 사이뇌 / 뇌줄기 / 소뇌','cerebrum / diencephalon / brainstem / cerebellum',''],['뇌들보','corpus callosum',''],['시상 / 시상하부','thalamus / hypothalamus',''],['숨뇌','medulla oblongata',''],['경막 / 거미막 / 연막','dura / arachnoid / pia mater',''],['거미막밑공간','subarachnoid space',''],['맥락얼기','choroid plexus',''],['중간뇌수도관','cerebral aqueduct',''],['거미막과립','arachnoid granulation',''],['뇌수두증','hydrocephalus',''],['척수원뿔 / 말총','conus medullaris / cauda equina',''],['숫구멍','fontanelle','']],
check:['CSF 총량(약 150 mL)과 하루 생성량(약 500 mL)은 교과서 대표값입니다 (확인 필요)','숫구멍이 닫히는 나이는 개인차가 크며 교재마다 범위가 다릅니다 (확인 필요)','신생아의 척수 끝 높이는 성인보다 낮게 소개되는데 구체적 높이는 (확인 필요)']
},

/* ---------------- 12 ---------------- */
{
id:'u12', no:12, title:'말초신경과 자율신경', en:'Peripheral & Autonomic Nervous System', topic:'Nervous system (PNS, ANS)',
problem:{
 title:'밤마다 손이 저린 사무직 환자',
 scene:`<p>40대 사무직 환자가 밤에 손이 저려 잠을 깬다고 합니다. 저린 곳은 <b>엄지, 검지, 중지</b>입니다. 의뢰서: <b>"r/o carpal tunnel syndrome"</b>. 선배: "손목에서 median nerve를 찾아서 단면적을 재 볼 거야."</p><p>그런데 검사 준비 중에 주사기를 본 환자가 갑자기 창백해지고 식은땀을 흘리며 어지럽다고 합니다.</p>`,
 mission:'엄지~중지의 감각을 맡는 신경이 척수의 어디에서 나와 어떤 길로 손목까지 오는지 설명하고, 손목에서 왜 눌릴 수 있는지 말하라. 덧붙여 환자가 갑자기 창백해지며 쓰러질 듯할 때 자율신경계에서 무슨 일이 일어나는지 설명하라.'
},
guess:'힌트: 손의 감각은 신경마다 맡은 구역이 있다. 팔로 가는 신경들은 목의 어디서 나올까? 몸에는 의지와 상관없이 심장과 혈관을 조절하는 신경도 있다.',
tools:[
 ['척수신경 (spinal nerves)','31쌍, 뒤뿌리와 앞뿌리, 피부분절.'],
 ['신경얼기 (plexuses)','앞가지들이 섞여 팔다리 신경을 만드는 곳.'],
 ['정중신경과 손목굴 (median nerve & carpal tunnel)','손의 감각 지도와 좁은 통로.'],
 ['반사와 뇌신경 (reflex arc & cranial nerves)','가장 단순한 신경 회로와 12쌍의 뇌신경.'],
 ['자율신경계 (autonomic nervous system)','교감과 부교감, 그리고 미주신경.']
],
steps:[
 {q:'척수에서 나오는 신경은 몇 쌍이고, 각각 감각과 운동을 어떻게 함께 실을까?',
  hint:'등 쪽 뿌리와 배 쪽 뿌리가 합쳐진다.',
  title:'척수신경 (Spinal nerves)',
  body:`<ul><li><b>31쌍</b>: cervical 8, thoracic 12, lumbar 5, sacral 5, coccygeal 1. (목뼈는 7개지만 목 신경은 8쌍)</li>
<li><b>Dorsal root</b>(감각, 세포체는 <b>dorsal root ganglion</b>에) + <b>ventral root</b>(운동) → 합쳐져 <b>mixed spinal nerve</b> → 다시 dorsal ramus(등)와 ventral ramus(앞·옆 몸통과 팔다리)로 갈라짐.</li>
<li>한 척수신경이 감각을 맡는 피부 구역을 <b>dermatome</b>이라 한다.</li></ul>`},
 {q:'팔로 가는 신경은 척수신경 한 개에서 바로 나올까?',
  hint:'여러 척수신경의 앞가지가 엉켰다 다시 나뉜다.',
  title:'신경얼기 (Plexuses)',
  body:`<div class="tbl"><table><tr><th>Plexus</th><th>척수 높이</th><th>대표 신경</th></tr>
<tr><td>Cervical</td><td>C1–C4</td><td><b>phrenic nerve</b>(C3–C5, 횡격막)</td></tr>
<tr><td><b>Brachial</b></td><td><b>C5–T1</b></td><td>musculocutaneous, axillary, radial, <b>median</b>, ulnar</td></tr>
<tr><td>Lumbar</td><td>L1–L4</td><td>femoral, obturator</td></tr>
<tr><td>Sacral</td><td>L4–S4</td><td>sciatic(가장 굵은 신경)</td></tr></table></div>
<p>등 부위(T2–T12)의 앞가지는 얼기를 만들지 않고 <b>intercostal nerve</b>로 간다. Brachial plexus는 roots → trunks → divisions → cords → branches 순으로 섞인다.</p>`},
 {q:'엄지~중지와 약지 절반의 손바닥 쪽 감각은 어느 신경이 맡을까? 그 신경은 손목의 어느 통로를 지날까?',
  hint:'새끼손가락 쪽은 ulnar, 손등 쪽 대부분은 radial.',
  title:'정중신경과 손목굴 (Median nerve & carpal tunnel)',
  body:`<ul><li><b>Median nerve</b>: brachial plexus의 lateral·medial cord에서 만들어져 위팔 → 아래팔 앞쪽을 따라 내려온다.</li>
<li>손목에서 <b>carpal tunnel</b>을 지난다. 바닥과 옆은 손목뼈(carpal bones), 지붕은 질긴 <b>flexor retinaculum</b>(transverse carpal ligament). 이 좁은 굴을 손가락을 굽히는 힘줄 9개(FDS 4, FDP 4, FPL 1)와 median nerve가 함께 지난다.</li>
<li>감각: 손바닥 쪽 <b>엄지, 검지, 중지, 약지의 엄지 쪽 절반</b>. 운동: 엄지두덩근(thenar muscles) 대부분 등.</li>
<li>비교: <b>ulnar nerve</b>는 새끼손가락과 약지 절반, carpal tunnel이 아닌 다른 통로로 지남. <b>radial nerve</b>는 손등 쪽 대부분과 손목 폄근.</li></ul>`},
 {q:'뜨거운 냄비를 만지면 생각하기도 전에 손을 뗀다. 이 반응은 뇌까지 갔다 올까? 그리고 뇌에서 바로 나오는 신경은 몇 쌍일까?',
  hint:'척수에서 바로 돌아오는 짧은 회로.',
  title:'반사와 뇌신경 (Reflex arc & cranial nerves)',
  body:`<p><b>Reflex arc</b>: receptor → sensory neuron → integration center(척수 등) → motor neuron → effector. 예: 무릎반사(patellar reflex)는 척수 L2–L4 수준의 회로.</p>
<p><b>Cranial nerves 12쌍</b>: I olfactory, II optic, III oculomotor, IV trochlear, V trigeminal, VI abducens, VII facial, VIII vestibulocochlear, IX glossopharyngeal, <b>X vagus</b>, XI accessory, XII hypoglossal. Vagus nerve는 목을 지나 가슴과 배의 장기까지 내려가는 부교감 신경의 주된 길이다.</p>`},
 {q:'무서울 때 심장이 뛰고, 밥을 먹은 뒤에는 나른해진다. 의지와 상관없는 이 조절은 어떤 두 시스템이 맡을까?',
  hint:'가속 페달과 브레이크.',
  title:'자율신경계 (ANS)',
  body:`<div class="tbl"><table><tr><th></th><th>Sympathetic</th><th>Parasympathetic</th></tr>
<tr><td>나오는 곳</td><td>thoracolumbar (T1–L2)</td><td>craniosacral (CN III, VII, IX, X + S2–S4)</td></tr>
<tr><td>별명</td><td>fight or flight</td><td>rest and digest</td></tr>
<tr><td>심박</td><td>↑</td><td>↓ (vagus)</td></tr>
<tr><td>동공</td><td>커짐(dilation)</td><td>작아짐(constriction)</td></tr>
<tr><td>기관지</td><td>넓어짐</td><td>좁아짐</td></tr>
<tr><td>소화</td><td>억제</td><td>촉진</td></tr>
<tr><td>절후 신경전달물질</td><td>주로 norepinephrine (땀샘은 ACh)</td><td>acetylcholine</td></tr></table></div>
<p>둘 다 신경세포 두 개(preganglionic → ganglion → postganglionic)로 이어지며, 절전 뉴런의 신경전달물질은 둘 다 ACh다. 부신속질(adrenal medulla)은 교감 자극에 epinephrine을 혈액으로 내보낸다.</p>`}
],
solve:`<ol>
<li>엄지~중지와 약지 절반의 손바닥 쪽 감각은 <b>median nerve</b>가 맡는다. 이 신경은 척수 C5–T1에서 나온 앞가지들이 만든 <b>brachial plexus</b>의 lateral·medial cord에서 만들어져, 위팔과 아래팔 앞쪽을 따라 손목까지 내려온다.</li>
<li>손목에서는 손목뼈와 flexor retinaculum으로 둘러싸인 좁은 <b>carpal tunnel</b>을 굽힘근 힘줄 9개와 함께 지난다. 굴 안의 압력이 높아지거나 공간이 좁아지면 신경이 눌려 그 신경이 맡은 구역이 저린다. 새끼손가락이 멀쩡한 것은 ulnar nerve가 다른 길로 가기 때문이다.</li>
<li><b>창백, 식은땀, 어지럼</b>: 바늘을 보는 등의 자극으로 부교감(vagus) 활동이 갑자기 커지고 교감 활동이 줄면, 심박이 느려지고 혈관이 넓어져 혈압이 떨어지고 뇌로 가는 혈류가 줄어 쓰러질 듯해진다. 이것을 <b>vasovagal (vagal) reaction / syncope</b>라 부른다. 검사자는 기관 지침에 따라 환자를 눕히고 도움을 요청한다.</li>
</ol>`,
sono:`<p>손목굴 초음파에서는 median nerve를 단면으로 찾아 단면적(cross-sectional area)을 잽니다. 10단원의 "벌집" 모양 신경, 5단원의 힘줄 anisotropy가 바로 옆에서 함께 보입니다. 검사 중 환자의 상태 변화를 알아차리는 것도 검사자의 일입니다.</p>`,
quiz:[
 {q:'Brachial plexus를 만드는 척수신경 높이는?',o:['C1–C4','C5–T1','L1–L4','L4–S4'],a:1,e:'Brachial plexus = C5–T1의 앞가지.'},
 {q:'Median nerve가 감각을 맡는 곳은?',o:['새끼손가락 전체','손등 대부분','손바닥 쪽 엄지~중지와 약지 절반','발바닥'],a:2,e:'손바닥 쪽 엄지, 검지, 중지, 약지의 엄지 쪽 절반.'},
 {q:'척수신경은 모두 몇 쌍?',o:['12','24','31','33'],a:2,e:'C8 + T12 + L5 + S5 + Co1 = 31쌍.'},
 {q:'부교감 신경의 주된 출력 경로가 되는 뇌신경은?',o:['V trigeminal','VII facial','X vagus','XII hypoglossal'],a:2,e:'Vagus nerve가 가슴과 배 장기의 부교감 신경을 대부분 실어 나른다.'},
 {q:'교감신경 자극의 효과가 아닌 것은?',o:['심박 증가','동공 확대','기관지 확장','소화 촉진'],a:3,e:'소화 촉진은 부교감 신경의 효과다.'}
],
terms:[['척수신경 / 뇌신경','spinal nerve / cranial nerve',''],['뒤뿌리 / 앞뿌리','dorsal root / ventral root',''],['뒤뿌리신경절','dorsal root ganglion',''],['피부분절','dermatome',''],['팔신경얼기','brachial plexus',''],['정중신경 / 자신경 / 노신경','median / ulnar / radial nerve',''],['손목굴 / 굽힘근지지띠','carpal tunnel / flexor retinaculum',''],['반사궁','reflex arc',''],['교감 / 부교감','sympathetic / parasympathetic',''],['미주신경','vagus nerve (CN X)',''],['미주신경성 실신','vasovagal syncope','']],
check:['Median nerve 단면적으로 손목굴증후군을 판단하는 기준값(문헌마다 약 9~12 mm² 범위로 다르게 제시)은 이 교재에서 다루지 않았습니다 (확인 필요)','실신 환자 대응은 실습 기관의 응급 지침을 따르세요']
},

/* ---------------- 13 ---------------- */
{
id:'u13', no:13, title:'특수 감각: 눈과 귀', en:'Special Senses: Eye & Ear', topic:'Sense organs',
problem:{
 title:'눈을 뜰 수 없는 환자의 눈 보기',
 scene:`<p>얼굴을 맞아 눈꺼풀이 퉁퉁 부어 눈을 뜰 수 없는 환자가 응급실에 왔습니다. 의사는 <b>감은 눈꺼풀 위에 젤을 듬뿍 바르고</b>, 누르지 않도록 손을 환자 얼굴에 기대 고정한 채 프로브를 가볍게 댑니다.</p><p>"수정체가 제자리에 있는지, 망막이 떨어지지 않았는지, 유리체 안에 뭐가 떠 있는지 볼 거야."</p>`,
 mission:'안구의 세 층과 안구 속 구조(방수, 수정체, 유리체)를 앞에서 뒤로 순서대로 설명하고, 초음파로 눈을 볼 때 각 구조가 정상이라면 어디에 어떻게 있어야 하는지 말하라.'
},
guess:'힌트: 안구의 벽은 몇 겹일까? 안구 속을 채운 것은 고체일까 액체일까? 수정체는 무엇에 매달려 있을까?',
tools:[
 ['눈의 부속 구조 (accessory structures)','눈꺼풀, 눈물, 눈을 움직이는 근육.'],
 ['안구의 세 층 (three tunics)','섬유층, 혈관층, 신경층(망막).'],
 ['안구 속 구조와 빛의 경로 (interior & light path)','방수, 수정체, 유리체와 조절.'],
 ['귀와 다른 특수 감각 (ear, smell, taste)','소리와 평형, 냄새와 맛.']
],
steps:[
 {q:'눈물은 어디서 만들어져 어디로 빠질까? 눈을 움직이는 근육은 몇 개일까?',
  hint:'울면 콧물이 나는 이유를 생각해 보자.',
  title:'눈의 부속 구조',
  body:`<ul><li>눈꺼풀(eyelid), 결막(<b>conjunctiva</b>: 눈꺼풀 안쪽과 흰자 앞을 덮는 막).</li>
<li><b>Lacrimal apparatus</b>: lacrimal gland(눈 위 바깥쪽)에서 눈물 → 눈 표면 → lacrimal puncta → canaliculi → lacrimal sac → <b>nasolacrimal duct</b> → 코안. 그래서 울면 콧물이 난다.</li>
<li><b>Extrinsic eye muscles 6개</b>: superior/inferior/medial/lateral rectus, superior/inferior oblique. 신경 지배를 외우는 식 "LR6 SO4, 나머지 3": lateral rectus는 CN VI, superior oblique는 CN IV, 나머지는 CN III.</li></ul>`},
 {q:'안구의 벽을 바깥부터 벗겨 낸다면 몇 겹이 나올까? 각 층은 무슨 일을 할까?',
  hint:'질긴 껍질, 피가 도는 층, 빛을 받는 층.',
  title:'안구의 세 층 (Three tunics)',
  body:`<div class="tbl"><table><tr><th>층</th><th>부분</th><th>기능</th></tr>
<tr><td><b>Fibrous tunic</b></td><td><b>sclera</b>(흰자), <b>cornea</b>(앞쪽의 투명한 창, 혈관 없음)</td><td>모양 유지, 보호, 빛 굴절(각막)</td></tr>
<tr><td><b>Vascular tunic (uvea)</b></td><td><b>choroid</b>(혈관과 색소), <b>ciliary body</b>(수정체 모양 조절, 방수 생성), <b>iris</b>(동공 크기 조절)</td><td>영양 공급, 빛 조절</td></tr>
<tr><td><b>Neural tunic</b></td><td><b>retina</b>: 시각세포 <b>rods</b>(어두운 빛), <b>cones</b>(색, 선명함). cone이 모인 <b>fovea centralis</b>(macula lutea 가운데). 시신경이 나가는 <b>optic disc</b>는 시각세포가 없는 맹점.</td><td>빛을 신경 신호로</td></tr></table></div>
<p>동공: 부교감 신경 → sphincter pupillae 수축 → 작아짐. 교감 신경 → dilator pupillae → 커짐(12단원).</p>`},
 {q:'빛이 눈에 들어와 망막에 닿기까지 무엇을 차례로 지날까? 가까운 것을 볼 때 수정체는 어떻게 변할까?',
  hint:'각막 → 앞쪽 액체 → 동공 → 렌즈 → 뒤쪽 젤 → 망막.',
  title:'안구 속 구조와 빛의 경로',
  body:`<ul><li><b>Lens</b>: 투명하고 혈관이 없다. <b>suspensory ligaments (zonular fibers)</b>로 ciliary body에 매달려 있다.</li>
<li><b>Anterior segment</b>(수정체 앞): anterior chamber(각막과 홍채 사이) + posterior chamber(홍채와 수정체 사이). 맑은 액체 <b>aqueous humor</b>로 차 있다. ciliary body가 만들고, 앞방 모서리의 <b>scleral venous sinus</b>(canal of Schlemm)로 빠진다. 배출이 막혀 안압이 오르는 병이 glaucoma.</li>
<li><b>Posterior segment</b>(수정체 뒤, vitreous chamber): 투명한 젤 <b>vitreous humor</b>로 차 있어 안구 모양을 유지하고 망막을 뒤쪽 벽에 밀착시킨다.</li>
<li><b>Accommodation</b>: 가까운 것을 볼 때 ciliary muscle 수축 → zonular fiber 느슨해짐 → 수정체가 둥글어져 굴절이 커짐.</li>
<li>빛의 경로: cornea → aqueous humor → pupil → lens → vitreous humor → retina. 망막이 뒤쪽 층에서 떨어지는 것을 <b>retinal detachment</b>라 한다.</li></ul>`},
 {q:'소리는 공기의 떨림이다. 이 떨림이 신경 신호가 되기까지 귀의 어디를 지날까? 그리고 귀는 소리 말고 무엇을 느낄까?',
  hint:'바깥귀 → 고막 → 작은 뼈 세 개 → 달팽이. 그리고 균형.',
  title:'귀와 다른 특수 감각',
  body:`<ul><li><b>External ear</b>: auricle, external acoustic meatus, <b>tympanic membrane</b>(고막).</li>
<li><b>Middle ear</b>: 귓속뼈 <b>malleus → incus → stapes</b>. stapes가 <b>oval window</b>를 밀어 진동을 속귀로 전달. <b>auditory (pharyngotympanic) tube</b>가 인두와 이어져 고막 안팎의 압력을 맞춘다.</li>
<li><b>Inner ear</b>(labyrinth): <b>cochlea</b>(달팽이관, spiral organ에서 소리 감지), <b>vestibule</b>(utricle, saccule: 머리의 기울기와 직선 가속), <b>semicircular canals</b>(회전). 신호는 CN VIII(vestibulocochlear)로.</li>
<li><b>Smell</b>: 코안 위쪽 olfactory epithelium → CN I. <b>Taste</b>: 혀의 taste bud, CN VII, IX, X. 기본 맛 다섯 가지(단맛, 짠맛, 신맛, 쓴맛, 감칠맛 umami).</li></ul>`}
],
solve:`<ol>
<li><b>벽(바깥 → 안)</b>: fibrous tunic(앞은 cornea, 나머지는 sclera) → vascular tunic(choroid, ciliary body, iris) → neural tunic(retina).</li>
<li><b>앞 → 뒤</b>: cornea → aqueous humor가 찬 anterior chamber → iris와 동공 → lens(zonular fiber로 매달림) → vitreous humor가 찬 vitreous chamber → 뒤쪽 벽(retina, choroid, sclera) → 뒤로 빠져나가는 optic nerve.</li>
<li><b>정상이라면</b>: aqueous와 vitreous는 맑은 액체·젤이라 대체로 어둡게(anechoic) 보인다. lens는 홍채 바로 뒤 가운데에 있다. retina는 뒤쪽 벽에 납작하게 붙어 있다. 유리체 안에 떠 있는 막이나 덩어리, 제자리를 벗어난 수정체는 이상 소견일 수 있으며 판단은 의사의 몫이다.</li>
<li><b>젤을 듬뿍, 누르지 않고</b>: 눈꺼풀 위에서도 소리가 잘 들어가게 하고, 다친 안구에 압력을 주지 않기 위해서다. 안구가 터졌을 가능성이 있으면 검사 여부부터 의사가 판단한다.</li>
</ol>`,
sono:`<p>눈 초음파(ocular ultrasound)는 응급실 POCUS에서 쓰이며, 안구 뒤 시신경을 싼 막의 굵기(optic nerve sheath diameter)를 재서 뇌압 상승의 단서로 삼기도 합니다. 11단원의 뇌막이 시신경을 따라 이어진다는 점과 연결됩니다.</p>`,
quiz:[
 {q:'Aqueous humor를 만드는 구조는?',o:['Lens','Ciliary body','Choroid','Retina'],a:1,e:'Ciliary body가 만들고 scleral venous sinus로 빠진다.'},
 {q:'Fibrous tunic의 앞쪽에 있는 투명하고 혈관 없는 부분은?',o:['Sclera','Cornea','Iris','Conjunctiva'],a:1,e:'Cornea는 빛을 굴절시키는 투명한 창이다.'},
 {q:'색을 감지하는 시각세포는?',o:['Rods','Cones','Ganglion cells','Bipolar cells'],a:1,e:'Cones는 색과 선명함, rods는 어두운 빛.'},
 {q:'Oval window에 붙어 진동을 속귀로 전달하는 귓속뼈는?',o:['Malleus','Incus','Stapes','Cochlea'],a:2,e:'Malleus → incus → stapes → oval window.'},
 {q:'머리의 회전을 감지하는 구조는?',o:['Cochlea','Semicircular canals','Tympanic membrane','Auditory tube'],a:1,e:'Semicircular canals는 회전, vestibule은 기울기와 직선 가속.'}
],
terms:[['결막','conjunctiva',''],['눈물기관 / 코눈물관','lacrimal apparatus / nasolacrimal duct',''],['공막 / 각막','sclera / cornea',''],['맥락막 / 섬모체 / 홍채','choroid / ciliary body / iris',''],['망막','retina',''],['막대세포 / 원뿔세포','rods / cones',''],['시신경원판','optic disc','맹점'],['방수 / 유리체','aqueous humor / vitreous humor',''],['수정체 / 섬모체띠','lens / zonular fibers',''],['망막박리','retinal detachment',''],['고막 / 귓속뼈','tympanic membrane / auditory ossicles',''],['달팽이 / 반고리관 / 안뜰','cochlea / semicircular canals / vestibule','']],
check:['눈 초음파의 검사 방법(압력, 젤 사용, 금기)은 응급의학 지침의 내용이므로 실습 기관 지침으로 (확인 필요)','Optic nerve sheath diameter의 기준값은 이 교재에서 다루지 않았습니다 (확인 필요)']
}
);
