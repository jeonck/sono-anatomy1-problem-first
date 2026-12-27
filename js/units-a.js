window.UNITS = window.UNITS || [];
window.UNITS.push(
/* ---------------- 1 ---------------- */
{
id:'u01', no:1, title:'해부학적 자세·방향·단면', en:'Anatomical Position, Directions & Planes', topic:'Anatomical terminology',
problem:{
 title:'"담낭을 세로로 하나, 가로로 하나 찍어 와"',
 scene:`<p>첫 실습 날입니다. 의뢰서에는 <b>"RUQ pain, r/o cholelithiasis"</b>(오른쪽 윗배 통증, 담석 여부 확인)라고 적혀 있습니다. 환자는 검사대에 똑바로 누워 있습니다.</p><p>선배가 말합니다. "담낭을 sagittal로 한 장, transverse로 한 장 찍어 와. 그리고 화면 왼쪽이 환자의 어디인지 말할 수 있어야 해."</p>`,
 mission:'프로브를 환자 몸 어디에, 어떤 방향으로 대야 하는지 말하고, 두 영상에서 화면의 위·아래·왼쪽·오른쪽이 환자의 어느 쪽인지 설명하라.'
},
guess:'힌트: "오른쪽"은 누구 기준일까? 누워 있는 사람에게 "위"는 어디일까? 몸을 자르는 방향에는 이름이 있을까?',
tools:[
 ['해부학적 자세 (anatomical position)','모든 방향 용어의 기준점. 환자가 누워 있어도 이 자세를 기준으로 말한다.'],
 ['방향 용어 (directional terms)','superior/inferior, anterior/posterior 등. "간 아래의 담낭"을 정확히 말하려면 필요하다.'],
 ['단면 (body planes)','sagittal, coronal, transverse. 프로브를 대는 방향이 곧 단면이다.'],
 ['영상 표시 관례 (image orientation)','화면의 어느 쪽에 환자의 어느 쪽이 나오는지에 대한 약속.']
],
steps:[
 {q:'환자가 누워 있다. 의뢰서의 "Right"는 환자 기준일까, 검사자 기준일까?',
  hint:'검사자가 환자를 마주 보고 서면 검사자의 오른쪽은 환자의 왼쪽이 된다.',
  title:'해부학적 자세 (Anatomical position)',
  body:`<p>해부학의 모든 방향은 하나의 기준 자세에서 말합니다.</p><ul><li>똑바로 서서 얼굴은 정면, 두 발은 바닥에 평행</li><li>팔은 몸 옆으로 내리고 <b>손바닥은 앞(anterior)</b>을 향함</li></ul><p><b>좌우(right/left)는 언제나 환자 기준</b>입니다. 검사자가 어디에 서 있든 바뀌지 않습니다.</p><p>누운 자세에도 이름이 있습니다. 얼굴이 위를 보며 누우면 <b>supine</b>(앙와위), 엎드리면 <b>prone</b>(복와위)입니다. 환자가 supine이어도 방향은 해부학적 자세로 서 있다고 상상하고 말합니다.</p>`},
 {q:'담낭은 간의 "아래"에 있다고 한다. 누워 있는 환자에서 이 "아래"는 천장 쪽일까, 발 쪽일까, 등 쪽일까?',
  hint:'해부학의 "아래(inferior)"는 중력이 아니라 해부학적 자세의 발 쪽을 뜻한다.',
  title:'방향 용어 (Directional terms)',
  body:`<div class="tbl"><table>
<tr><th>용어</th><th>뜻</th><th>예</th></tr>
<tr><td>Superior / Inferior (cranial / caudal)</td><td>머리 쪽 / 발 쪽</td><td>심장은 횡격막보다 superior</td></tr>
<tr><td>Anterior / Posterior (ventral / dorsal)</td><td>앞(배) 쪽 / 뒤(등) 쪽</td><td>흉골은 척추보다 anterior</td></tr>
<tr><td>Medial / Lateral</td><td>몸의 정중선에 가까운 / 먼</td><td>코는 눈보다 medial</td></tr>
<tr><td>Proximal / Distal</td><td>(팔다리에서) 몸통에 가까운 / 먼</td><td>무릎은 발목보다 proximal</td></tr>
<tr><td>Superficial / Deep</td><td>표면에 가까운 / 깊은</td><td>피부는 근육보다 superficial</td></tr>
<tr><td>Ipsilateral / Contralateral</td><td>같은 쪽 / 반대쪽</td><td>간과 오른쪽 신장은 ipsilateral</td></tr>
</table></div><p>담낭(gallbladder)은 간 오른엽의 아랫면(visceral surface)에 붙어 있습니다. 따라서 해부학적으로 간보다 <b>inferior</b>이고, 간의 아랫면이 뒤쪽으로 기울어 있어 대체로 <b>posterior</b> 쪽으로도 놓입니다.</p>`},
 {q:'몸을 식빵처럼 자른다면 자를 수 있는 방향은 몇 가지이고, 각각 몸을 어떤 두 부분으로 나눌까?',
  hint:'좌/우로, 앞/뒤로, 위/아래로 나누는 세 가지를 떠올려 보자.',
  title:'단면 (Body planes)',
  body:`<ul>
<li><b>Sagittal plane</b> (시상면): 몸을 <b>좌우</b>로 나눈다. 정확히 가운데면 midsagittal(median), 한쪽으로 치우치면 parasagittal.</li>
<li><b>Coronal (frontal) plane</b> (관상면): 몸을 <b>앞뒤</b>로 나눈다.</li>
<li><b>Transverse (horizontal, axial) plane</b> (횡단면): 몸을 <b>위아래</b>로 나눈다. 이렇게 자른 면을 cross section이라 한다.</li>
<li><b>Oblique plane</b>: 위 세 면에 비스듬한 면.</li>
</ul><p>초음파에서 프로브(transducer)는 칼과 같습니다. 프로브를 몸의 긴 축을 따라 세로로 대면 sagittal(초음파에서는 흔히 <b>longitudinal</b>이라고도 부름), 가로로 대면 transverse 영상이 나옵니다. 장기 자체의 긴 축에 맞춰 비스듬히 대는 경우도 많습니다.</p>`},
 {q:'영상 화면에는 위·아래·왼쪽·오른쪽만 있다. 환자의 머리 쪽과 환자의 오른쪽은 화면 어디에 나와야 할까?',
  hint:'화면 맨 위는 프로브가 닿은 피부 쪽이다. 나머지는 약속(convention)으로 정해져 있다.',
  title:'영상 표시 관례 (Image orientation)',
  body:`<p>복부 초음파에서 흔히 쓰는 관례는 다음과 같습니다 (기관 프로토콜을 따를 것).</p><ul>
<li>화면 <b>위</b> = 프로브에 가까운 쪽. 환자가 supine이고 배에 프로브를 대면 <b>anterior</b>.</li>
<li><b>Sagittal/longitudinal</b> 영상: 화면 <b>왼쪽 = 환자의 superior(머리 쪽)</b>, 오른쪽 = inferior.</li>
<li><b>Transverse</b> 영상: 화면 <b>왼쪽 = 환자의 오른쪽</b>. 환자의 발 쪽에서 머리 쪽을 올려다보는 모습이며, CT 축상 영상과 같은 방향이다.</li>
</ul><p>그래서 프로브에는 방향 표시(notch, marker)가 있고, 이 표시를 sagittal에서는 머리 쪽, transverse에서는 환자의 오른쪽으로 두는 것이 기본입니다.</p>`}
],
solve:`<ol>
<li><b>어디에</b>: 담낭은 RUQ(오른쪽 위 사분면), 오른쪽 갈비뼈 아래 경계(right costal margin) 바로 아래에 있다. 프로브를 그 부근에 댄다.</li>
<li><b>Sagittal 영상</b>: 프로브를 몸의 긴 축을 따라 세로로 대고 marker를 머리 쪽으로. 화면 위 = anterior, 화면 왼쪽 = superior, 오른쪽 = inferior. 간이 담낭보다 앞·위에 보인다.</li>
<li><b>Transverse 영상</b>: 프로브를 90도 돌려 marker를 환자의 오른쪽으로. 화면 위 = anterior, 화면 왼쪽 = 환자의 right, 오른쪽 = 환자의 left.</li>
<li>"오른쪽"은 항상 환자 기준이고, "아래(inferior)"는 누운 자세에서도 발 쪽이다.</li>
</ol>`,
sono:`<p>방향 용어는 초음파 보고서의 문장이 됩니다. 예: "A 1.2 cm echogenic focus in the <i>posterior</i> gallbladder lumen." 방향을 틀리게 쓰면 다른 의사가 다른 곳을 찾게 됩니다. 영상 표시 관례는 기관과 검사 종류(예: 심장 초음파)에 따라 다를 수 있으니 실습 기관의 프로토콜을 따르세요.</p>`,
quiz:[
 {q:'The knee is ______ to the ankle.',o:['distal','proximal','medial','superficial'],a:1,e:'팔다리에서 몸통에 더 가까우면 proximal. 무릎은 발목보다 몸통에 가깝다.'},
 {q:'몸을 앞(anterior)과 뒤(posterior)로 나누는 단면은?',o:['Sagittal','Transverse','Coronal (frontal)','Oblique'],a:2,e:'Coronal(frontal) plane은 앞뒤로 나눈다. Sagittal은 좌우, transverse는 위아래.'},
 {q:'환자가 얼굴을 아래로 하고 엎드려 있다. 이 자세는?',o:['Supine','Prone','Anatomical position','Lateral decubitus'],a:1,e:'엎드린 자세는 prone, 얼굴이 위를 보며 누운 자세는 supine.'},
 {q:'일반적인 transverse 복부 초음파 영상에서 화면 왼쪽에 나오는 것은?',o:['환자의 왼쪽','환자의 오른쪽','환자의 머리 쪽','환자의 등 쪽'],a:1,e:'Transverse 관례는 화면 왼쪽 = 환자 오른쪽 (발 쪽에서 올려다보는 모습).'},
 {q:'The sternum is ______ to the vertebral column.',o:['posterior','anterior','inferior','lateral'],a:1,e:'흉골(sternum)은 앞쪽, 척추는 뒤쪽에 있다.'}
],
terms:[['해부학적 자세','anatomical position',''],['앙와위 / 복와위','supine / prone',''],['위쪽 / 아래쪽','superior / inferior','= cranial / caudal'],['앞쪽 / 뒤쪽','anterior / posterior','= ventral / dorsal'],['안쪽 / 가쪽','medial / lateral',''],['몸쪽 / 먼쪽','proximal / distal','팔다리에서 사용'],['시상면','sagittal plane','초음파: longitudinal'],['관상면','coronal (frontal) plane',''],['횡단면','transverse (axial) plane','']],
check:['영상 표시 관례(화면 왼쪽 = superior / 환자 오른쪽)는 일반 복부 초음파의 흔한 관례로 소개했습니다. 실습 기관과 검사 종류별 프로토콜은 (확인 필요)']
},

/* ---------------- 2 ---------------- */
{
id:'u02', no:2, title:'체강·장막·복부 구역', en:'Body Cavities, Serous Membranes & Abdominal Regions', topic:'Anatomical terminology (body organization)',
problem:{
 title:'"오른쪽 위부터 봐. 피는 거기로 모이니까"',
 scene:`<p>교통사고 환자가 응급실에 실려 왔습니다. 의사가 FAST(외상 환자에게 배와 심장 주위에 피가 고였는지 빠르게 보는 초음파) 검사를 하면서 오른쪽 윗배, 간과 오른쪽 신장 사이부터 봅니다.</p><p>옆에서 본 당신에게 두 가지 궁금증이 생깁니다. 왜 하필 간과 신장 사이를 볼까? 그리고 교과서에는 신장이 "복막 뒤(retroperitoneal)"에 있다는데, 신장 주위에 생긴 피도 그곳에 보일까?</p>`,
 mission:'누워 있는 환자의 배 안에 흘러나온 피가 어디로 모이는지, 그리고 "복강 안의 피"와 "신장 주위(복막 뒤)의 피"가 왜 서로 다른 공간인지 설명하라.'
},
guess:'힌트: 배 안은 하나의 큰 빈 공간일까, 막으로 나뉜 여러 공간일까? 누운 사람에게서 가장 낮은 곳은 어디일까?',
tools:[
 ['체강 (body cavities)','몸 안의 큰 공간들과 그 경계(횡격막 등).'],
 ['장막 (serous membranes)','장기를 싸는 두 겹의 막. 액체가 고이는 "공간"은 이 두 겹 사이에 생긴다.'],
 ['복막 안 / 복막 뒤 장기 (intraperitoneal / retroperitoneal)','어떤 장기가 복막강에 매달려 있고 어떤 장기가 그 뒤에 있는지.'],
 ['복부 사분면과 9구역 (quadrants & regions)','"RUQ"처럼 위치를 말하는 지도.']
],
steps:[
 {q:'몸통 안에는 큰 방이 몇 개 있을까? 가슴과 배를 나누는 벽은 무엇일까?',
  hint:'등 쪽 방(뇌와 척수)과 배 쪽 방(가슴과 배)으로 먼저 나눠 보자.',
  title:'체강 (Body cavities)',
  body:`<ul>
<li><b>Dorsal (posterior) cavity</b>: cranial cavity(뇌) + vertebral canal(척수)</li>
<li><b>Ventral (anterior) cavity</b>
 <ul><li><b>Thoracic cavity</b>: 양쪽 <b>pleural cavity</b>(폐), 가운데 <b>mediastinum</b>(심장, 식도, 기관, 큰 혈관). 심장은 mediastinum 안의 <b>pericardial cavity</b>에 있다.</li>
 <li><b>Abdominopelvic cavity</b>: abdominal cavity(위, 간, 장 등) + pelvic cavity(방광, 생식기관, 직장)</li></ul></li>
</ul><p>Thoracic cavity와 abdominopelvic cavity를 나누는 근육 벽은 <b>diaphragm</b>(횡격막)입니다.</p>`},
 {q:'주먹으로 바람이 덜 찬 풍선을 누른다고 상상해 보자. 주먹에 닿은 풍선 면, 바깥 면, 그 사이 공기에 각각 이름을 붙인다면?',
  hint:'주먹 = 장기, 주먹에 붙은 면 = visceral, 바깥 면 = parietal.',
  title:'장막 (Serous membranes)',
  body:`<p>장막은 한 장의 막이 접혀 두 겹이 된 것입니다.</p><ul>
<li><b>Parietal layer</b>(벽측층): 체강의 벽을 덮음</li>
<li><b>Visceral layer</b>(장측층): 장기 표면을 직접 덮음</li>
<li>두 층 사이의 좁은 공간(serous cavity)에는 소량의 <b>serous fluid</b>가 있어 장기가 움직일 때 마찰을 줄인다.</li>
</ul><div class="tbl"><table><tr><th>장막</th><th>싸는 장기</th><th>액체가 고이면</th></tr>
<tr><td>Pleura (가슴막)</td><td>폐</td><td>pleural effusion</td></tr>
<tr><td>Pericardium (심장막, serous 부분)</td><td>심장</td><td>pericardial effusion</td></tr>
<tr><td>Peritoneum (복막)</td><td>복부 장기</td><td>ascites, hemoperitoneum(피)</td></tr></table></div>
<p>평소에는 거의 붙어 있는 "잠재 공간(potential space)"이라, 액체가 생겨야 공간으로 보이게 됩니다.</p>`},
 {q:'모든 복부 장기가 복막 주머니 안에 들어 있을까? 신장, 췌장, 대동맥은 어디에 있을까?',
  hint:'복막은 배 앞쪽과 옆을 덮고 뒤쪽 벽에서는 장기 앞을 지나간다.',
  title:'복막 안 / 복막 뒤 (Intraperitoneal vs Retroperitoneal)',
  body:`<ul>
<li><b>Intraperitoneal</b>: 거의 전체가 visceral peritoneum으로 싸이고 mesentery 등으로 매달린 장기. 예: 간, 위, 비장, 공장(jejunum)과 회장(ileum), 가로결장, 구불결장.</li>
<li><b>Retroperitoneal</b>: 뒤쪽 배벽과 parietal peritoneum 사이에 있어 <b>앞면만</b> 복막에 덮인 장기. 예: <b>신장, 부신, 요관, 췌장(대부분), 대동맥, 하대정맥(IVC), 십이지장(대부분), 오름·내림결장</b>.</li>
</ul><p>외우는 요령으로 SAD PUCKER(Suprarenal glands, Aorta/IVC, Duodenum, Pancreas, Ureters, Colon(ascending/descending), Kidneys, Esophagus, Rectum)를 쓰기도 합니다. 일부는 "대부분" 또는 "일부 구간"만 해당하니 교재 표로 확인하세요.</p>`},
 {q:'"RUQ"는 어떻게 나눈 구역일까? 사분면 말고 더 잘게 나누는 방법도 있을까?',
  hint:'배꼽을 지나는 세로선과 가로선. 9칸은 틱택토 판처럼.',
  title:'사분면과 9구역 (Quadrants & 9 regions)',
  body:`<p><b>4 quadrants</b>: 배꼽을 지나는 정중선과 가로선으로 나눔.</p><div class="tbl"><table>
<tr><th>사분면</th><th>주요 장기 (일부)</th></tr>
<tr><td>RUQ</td><td>간 대부분, 담낭, 오른쪽 신장, 십이지장 일부</td></tr>
<tr><td>LUQ</td><td>비장, 위, 왼쪽 신장, 췌장 몸통·꼬리</td></tr>
<tr><td>RLQ</td><td>맹장(cecum), 충수(appendix), 오른쪽 난소</td></tr>
<tr><td>LLQ</td><td>구불결장(sigmoid colon), 왼쪽 난소</td></tr></table></div>
<p><b>9 regions</b>: 위줄 right hypochondriac · epigastric · left hypochondriac / 가운데 줄 right lumbar · umbilical · left lumbar / 아랫줄 right iliac(inguinal) · hypogastric(pubic) · left iliac(inguinal).</p>
<p><b>누운 자세의 낮은 곳</b>: 환자가 supine이면 복강 안의 자유 액체는 중력 방향의 낮은 오목한 곳(dependent recess)으로 흐릅니다. 윗배에서는 간과 오른쪽 신장 사이의 <b>hepatorenal recess (Morison's pouch)</b>, 골반에서는 여성의 <b>rectouterine pouch (pouch of Douglas)</b>, 남성의 <b>rectovesical pouch</b>가 대표적입니다.</p>`}
],
solve:`<ol>
<li>배 안의 피(hemoperitoneum)는 <b>peritoneal cavity</b>, 즉 parietal과 visceral peritoneum 사이의 공간에 고인다. 환자가 누워 있으면 피는 가장 낮은 오목한 곳으로 흐르고, 윗배에서는 간과 오른쪽 신장 사이의 <b>Morison's pouch</b>가 그런 곳이다. 그래서 RUQ부터 본다.</li>
<li>Morison's pouch는 간을 덮은 복막과 신장 <b>앞을 지나는</b> 복막 사이의 복강 공간이다. 신장 자체는 그 복막 <b>뒤</b>(retroperitoneum)에 있다.</li>
<li>따라서 신장 주위의 출혈은 복막 뒤 공간에 머물고, 복강으로 자유롭게 흘러 Morison's pouch에 고이지 않는다. 같은 "오른쪽 윗배의 피"라도 막 한 장을 사이에 둔 다른 공간이다.</li>
</ol>`,
sono:`<p>FAST는 보통 RUQ(간-신장 사이), LUQ(비장-신장 사이), 골반, 심장 주위(subxiphoid)를 봅니다. 모두 "장막 사이의 잠재 공간 중 액체가 모이기 쉬운 곳"입니다. 이 단원의 체강·장막 개념이 그대로 검사 순서가 됩니다.</p>`,
quiz:[
 {q:'다음 중 retroperitoneal 장기는?',o:['Spleen','Stomach','Kidney','Liver'],a:2,e:'신장은 뒤쪽 배벽에 붙어 앞면만 복막에 덮인 retroperitoneal 장기다.'},
 {q:'장기 표면을 직접 덮는 장막 층은?',o:['Parietal layer','Visceral layer','Mesentery','Fascia'],a:1,e:'Visceral layer는 장기(viscera) 표면, parietal layer는 체강 벽(paries = 벽).'},
 {q:'충수(appendix)가 보통 위치하는 사분면은?',o:['RUQ','LUQ','RLQ','LLQ'],a:2,e:'충수는 맹장에 붙어 있으며 보통 RLQ에 있다.'},
 {q:'Mediastinum에 들어 있는 것은?',o:['양쪽 폐','심장(pericardial cavity)','간','신장'],a:1,e:'Mediastinum에는 심장, 기관, 식도, 큰 혈관이 있다. 폐는 양옆의 pleural cavity에 있다.'},
 {q:'Parietal pleura와 visceral pleura 사이에 액체가 고인 상태는?',o:['Ascites','Pleural effusion','Pericardial effusion','Edema'],a:1,e:'Pleura 사이에 액체가 고이면 pleural effusion. 복막강이면 ascites.'}
],
terms:[['횡격막','diaphragm',''],['세로칸','mediastinum',''],['가슴막 / 심장막 / 복막','pleura / pericardium / peritoneum',''],['벽측층 / 장측층','parietal / visceral layer',''],['복막뒤','retroperitoneal',''],['간신장오목','hepatorenal recess (Morison’s pouch)',''],['직장자궁오목','rectouterine pouch (pouch of Douglas)',''],['갈비밑부위','hypochondriac region',''],['명치부위','epigastric region','']],
check:['FAST 검사 구성(보는 위치의 수와 순서)은 응급의학 프로토콜마다 다를 수 있습니다 (확인 필요)','SAD PUCKER의 각 장기가 "전부" 또는 "일부"만 복막뒤인지는 교재 기준으로 (확인 필요)']
},

/* ---------------- 3 ---------------- */
{
id:'u03', no:3, title:'몸은 무엇으로 이루어졌나', en:'Basic Chemistry of the Body', topic:'Basic chemistry',
problem:{
 title:'검은 방광, 하얀 돌',
 scene:`<p>오늘 본 영상 두 장입니다.</p><ul><li>소변이 찬 방광(urinary bladder)은 속이 <b>새까맣다</b>.</li><li>담낭 안의 작은 돌은 <b>하얗게 빛나고</b>, 그 뒤로 검은 그림자가 길게 생긴다.</li></ul><p>선배: "왜 그렇게 보이는지 물리는 다음 학기에 배울 거야. 오늘은 각각이 <b>무엇으로 만들어졌는지</b>부터 말해 봐."</p>`,
 mission:'소변, 담즙, 담석, 뼈가 주로 어떤 물질로 이루어졌는지 화학 용어로 설명하고, "균일한 액체"와 "결정이 된 고체"가 왜 다를 수 있는지 구성 성분 수준에서 말하라.'
},
guess:'힌트: 몸에서 가장 많은 물질은? 물에 잘 녹는 것과 안 녹는 것의 차이는? 콜레스테롤은 어떤 종류의 분자일까?',
tools:[
 ['원소·원자·이온 (elements, atoms, ions)','몸을 이루는 재료의 단위.'],
 ['화학 결합 (chemical bonds)','이온 결합, 공유 결합(극성/비극성), 수소 결합. 무엇이 물에 녹는지를 결정한다.'],
 ['물과 pH (water, acids & bases)','몸의 대부분을 차지하는 용매와 산염기 균형.'],
 ['유기 분자와 무기염 (organic molecules & salts)','탄수화물, 지질(콜레스테롤), 단백질, 핵산, 그리고 뼈의 칼슘 인산염.']
],
steps:[
 {q:'사람 몸의 질량을 원소별로 나누면 어떤 원소가 가장 많을까? 소변과 혈액에 녹아 있는 "전해질"은 무엇일까?',
  hint:'몸의 대부분은 물(H₂O)과 유기물(C, H, O, N)이다.',
  title:'원소, 원자, 이온',
  body:`<ul><li>몸 질량의 약 96%는 <b>산소(O), 탄소(C), 수소(H), 질소(N)</b>. 그다음으로 칼슘(Ca), 인(P) 등이 많다.</li>
<li><b>원자(atom)</b> = 양성자(+), 중성자, 전자(−). 전자를 잃거나 얻으면 전하를 띤 <b>이온(ion)</b>이 된다. 양이온 <b>cation</b>(Na⁺, K⁺, Ca²⁺), 음이온 <b>anion</b>(Cl⁻, HCO₃⁻).</li>
<li>물에 녹아 전기를 통하게 하는 이온을 <b>전해질(electrolyte)</b>이라 한다. 신경과 근육의 신호(10단원)가 이 이온들로 움직인다.</li></ul>`},
 {q:'소금(NaCl)과 설탕은 물에 잘 녹는데 기름은 왜 물과 섞이지 않을까?',
  hint:'물 분자는 한쪽은 약간 +, 한쪽은 약간 −인 극성(polar) 분자다.',
  title:'화학 결합 (Chemical bonds)',
  body:`<div class="tbl"><table><tr><th>결합</th><th>방식</th><th>예</th></tr>
<tr><td>Ionic bond</td><td>전자를 주고받아 생긴 양·음이온이 끌어당김</td><td>NaCl</td></tr>
<tr><td>Nonpolar covalent</td><td>전자를 고르게 공유</td><td>C–H (지방, 콜레스테롤의 대부분)</td></tr>
<tr><td>Polar covalent</td><td>전자를 한쪽으로 치우쳐 공유</td><td>물의 O–H</td></tr>
<tr><td>Hydrogen bond</td><td>분자 사이의 약한 인력</td><td>물 분자끼리, DNA 두 가닥 사이</td></tr></table></div>
<p>"비슷한 것끼리 녹는다." 극성 분자와 이온은 물에 잘 녹고(<b>hydrophilic</b>), 비극성 분자는 물을 피한다(<b>hydrophobic</b>). 지질은 대부분 비극성이라 물에 잘 녹지 않는다.</p>`},
 {q:'물은 몸무게의 대략 얼마를 차지할까? 혈액의 pH는 몇이어야 할까?',
  hint:'성인은 몸무게의 절반을 넘는다. 혈액은 아주 약한 염기성이다.',
  title:'물과 pH',
  body:`<ul><li>물은 성인 몸무게의 약 <b>50~60%</b>(나이, 성별, 체지방에 따라 다름). 약 2/3는 세포 안(intracellular fluid), 1/3은 세포 밖(extracellular fluid: 혈장, 조직액).</li>
<li>물의 성질: 뛰어난 <b>용매(solvent)</b>, 높은 <b>비열(heat capacity)</b>로 체온을 안정시킴, 윤활, 화학 반응의 재료(가수분해 hydrolysis).</li>
<li><b>pH</b> = 수소 이온(H⁺) 농도의 척도. 7은 중성, 낮을수록 산성. 혈액의 정상 pH는 <b>7.35~7.45</b>이며 bicarbonate(HCO₃⁻) 등 <b>buffer</b>가 이 범위를 지킨다.</li></ul>`},
 {q:'콜레스테롤, 단백질, 포도당, 뼈의 미네랄은 각각 어떤 종류의 분자일까?',
  hint:'탄소 골격이 있으면 유기물(organic), 없으면 대개 무기물(inorganic).',
  title:'유기 분자와 무기염',
  body:`<div class="tbl"><table><tr><th>종류</th><th>단위 / 예</th><th>몸에서의 역할</th></tr>
<tr><td>Carbohydrate</td><td>glucose → glycogen</td><td>에너지</td></tr>
<tr><td>Lipid</td><td>triglyceride, phospholipid, <b>steroid(cholesterol)</b></td><td>저장 에너지, 세포막, 호르몬, 담즙산염의 원료</td></tr>
<tr><td>Protein</td><td>amino acid → peptide bond → protein</td><td>효소, 구조(collagen), 운반</td></tr>
<tr><td>Nucleic acid</td><td>nucleotide → DNA, RNA</td><td>유전 정보</td></tr>
<tr><td>ATP</td><td>adenosine + 3 phosphates</td><td>세포의 에너지 화폐</td></tr></table></div>
<p>무기염(inorganic salt)으로는 뼈의 <b>calcium phosphate</b>가 대표적이며, <b>hydroxyapatite</b> 결정 형태로 collagen 섬유 사이에 쌓여 뼈를 단단하게 한다(7단원).</p>`}
],
solve:`<ol>
<li><b>소변</b>: 대부분 물이며 이온(Na⁺, K⁺, Cl⁻)과 요소(urea) 등이 녹아 있는 <b>균일한 용액</b>이다.</li>
<li><b>담즙(bile)</b>: 물에 담즙산염(bile salt), 콜레스테롤, 인지질, 빌리루빈이 섞인 액체. 콜레스테롤은 비극성이라 물에 잘 녹지 않고, 담즙산염과 인지질 덕분에 녹은 상태를 유지한다.</li>
<li><b>담석(gallstone)</b>: 콜레스테롤이 녹아 있을 수 있는 양을 넘거나 다른 성분의 균형이 깨지면 <b>결정</b>이 되어 굳는다. 많은 담석은 콜레스테롤이 주성분이고, 빌리루빈 칼슘염 같은 색소 성분이 주가 되는 돌도 있다.</li>
<li><b>뼈</b>: collagen(단백질)에 calcium phosphate(hydroxyapatite)가 쌓인 단단한 조직.</li>
<li>균일한 액체는 내부에 성질이 바뀌는 경계가 거의 없고, 결정이 된 고체나 무기질이 많은 조직은 주변 액체·연부조직과 성질이 크게 다르다. 소리가 이 차이를 만났을 때 어떻게 반사·흡수되는지는 물리(PHYS 1410, 음향 임피던스)에서 배운다.</li>
</ol>`,
sono:`<p>초음파 보고서의 기본 단어는 이 차이에서 나옵니다. 메아리가 없는 균일한 액체는 <b>anechoic</b>(검게), 강하게 반사하는 구조는 <b>echogenic / hyperechoic</b>(밝게), 뒤쪽으로 소리가 잘 지나가지 못해 생긴 검은 띠는 <b>acoustic shadowing</b>이라 부릅니다. 화학은 "무엇으로 만들어졌는가", 물리는 "그래서 소리가 어떻게 행동하는가"를 맡습니다.</p>`,
quiz:[
 {q:'인체에서 가장 많은 화합물은?',o:['단백질','물','지방','DNA'],a:1,e:'물이 성인 몸무게의 약 50~60%를 차지한다.'},
 {q:'물 분자들 사이를 잡아당기는 약한 인력은?',o:['Ionic bond','Nonpolar covalent bond','Hydrogen bond','Peptide bond'],a:2,e:'한 물 분자의 H(약간 +)와 다른 물 분자의 O(약간 −) 사이의 hydrogen bond.'},
 {q:'정상 혈액 pH 범위는?',o:['6.8~7.0','7.0~7.2','7.35~7.45','7.8~8.0'],a:2,e:'혈액은 7.35~7.45의 약한 염기성이다.'},
 {q:'Cholesterol이 속하는 분자 종류는?',o:['Carbohydrate','Protein','Lipid (steroid)','Nucleic acid'],a:2,e:'콜레스테롤은 고리 4개 구조의 steroid로 지질(lipid)이다.'},
 {q:'뼈를 단단하게 하는 무기질 결정은?',o:['Sodium chloride','Calcium phosphate (hydroxyapatite)','Glycogen','Keratin'],a:1,e:'Collagen 사이에 쌓인 calcium phosphate(hydroxyapatite)가 뼈의 단단함을 만든다.'}
],
terms:[['원소 / 원자 / 이온','element / atom / ion',''],['양이온 / 음이온','cation / anion',''],['전해질','electrolyte',''],['친수성 / 소수성','hydrophilic / hydrophobic',''],['완충제','buffer',''],['가수분해','hydrolysis',''],['수산화인회석','hydroxyapatite',''],['무에코 / 고에코','anechoic / hyperechoic','초음파 용어'],['음향 그림자','acoustic shadowing','초음파 용어']],
check:['담석의 종류별 비율(콜레스테롤석이 차지하는 비율)은 인구 집단마다 다르게 보고됩니다 (확인 필요)','에코 양상의 물리적 원리는 PHYS 1410과 초음파 물리(SPI) 범위이므로 여기서는 용어만 소개했습니다']
},

/* ---------------- 4 ---------------- */
{
id:'u04', no:4, title:'세포와 막 수송', en:'The Cell & Membrane Transport', topic:'Cell and membrane physiology',
problem:{
 title:'"그냥 증류수를 넣으면 안 돼?"',
 scene:`<p>응급실에서 탈수 환자에게 간호사가 <b>0.9% 생리식염수(normal saline)</b>를 연결합니다. 함께 실습하던 친구가 묻습니다. "물이 부족한 거면 깨끗한 증류수를 넣으면 되지 않아?"</p><p>같은 날, 다리가 퉁퉁 부은 환자의 초음파에서 피부 아래 지방층 사이사이에 액체가 스며 있는 모습을 봤습니다.</p>`,
 mission:'순수한 물을 혈관에 많이 넣으면 적혈구에 어떤 일이 생기는지 설명하고, 다리의 부종(edema)이 어떤 "물의 이동"으로 생기는지 말하라.'
},
guess:'힌트: 물은 무엇을 따라 움직일까? 세포막은 무엇이든 다 통과시킬까? 혈관 안과 밖의 물은 어떤 힘으로 오갈까?',
tools:[
 ['세포의 구조 (cell structure)','세포막, 세포질, 세포소기관, 핵.'],
 ['세포막의 구조 (plasma membrane)','인지질 이중층과 단백질. 무엇이 쉽게 통과하는지를 정한다.'],
 ['수동 수송 (passive transport)','확산, 촉진 확산, 삼투, 여과.'],
 ['장성 (tonicity)','등장·저장·고장 용액에서 세포가 어떻게 변하는지.'],
 ['능동 수송 (active transport)','ATP를 써서 농도 차이를 거슬러 옮기는 방법.']
],
steps:[
 {q:'세포를 작은 공장이라고 하면, 담장, 발전소, 단백질 조립 라인, 포장·출하 부서, 재활용 센터는 각각 무엇일까?',
  hint:'담장 = plasma membrane, 발전소 = mitochondria.',
  title:'세포의 구조',
  body:`<div class="tbl"><table><tr><th>구조</th><th>기능</th></tr>
<tr><td>Plasma membrane</td><td>세포의 경계, 출입 통제</td></tr>
<tr><td>Nucleus</td><td>DNA 보관, 유전자 발현 조절</td></tr>
<tr><td>Ribosome</td><td>단백질 합성</td></tr>
<tr><td>Rough ER</td><td>리보솜이 붙어 있음. 분비·막 단백질 합성</td></tr>
<tr><td>Smooth ER</td><td>지질 합성, 해독, 근육세포에서는 Ca²⁺ 저장</td></tr>
<tr><td>Golgi apparatus</td><td>단백질 수정·포장·출하</td></tr>
<tr><td>Lysosome</td><td>소화 효소로 분해·재활용</td></tr>
<tr><td>Mitochondrion</td><td>세포호흡으로 ATP 대부분 생산</td></tr>
<tr><td>Cytoskeleton</td><td>세포 모양 유지, 이동</td></tr></table></div>`},
 {q:'산소, 이산화탄소, 나트륨 이온, 포도당 중 세포막을 그냥 통과하기 쉬운 것은?',
  hint:'막의 가운데는 기름(지방산 꼬리) 층이다.',
  title:'세포막: 인지질 이중층 (Phospholipid bilayer)',
  body:`<ul><li>인지질(phospholipid)의 머리는 친수성, 꼬리는 소수성. 머리를 바깥(물 쪽)으로 꼬리를 안쪽으로 하여 <b>두 겹</b>을 이룬다.</li>
<li>여기에 단백질(채널, 운반체, 수용체)과 콜레스테롤이 섞여 움직이는 모자이크 같다고 해서 <b>fluid mosaic model</b>이라 부른다.</li>
<li><b>선택적 투과성(selectively permeable)</b>: 작고 비극성인 O₂, CO₂는 쉽게 통과. 이온(Na⁺, K⁺)과 포도당 같은 극성 분자는 단백질 통로나 운반체가 필요하다. 물은 조금씩 통과하며 많은 양은 <b>aquaporin</b>이라는 물 통로로 지나간다.</li></ul>`},
 {q:'향수 냄새는 왜 방 전체로 퍼질까? 물은 막을 사이에 두고 어느 쪽으로 움직일까?',
  hint:'물질은 진한 곳에서 묽은 곳으로. 물은 "녹아 있는 것이 더 많은 쪽"으로.',
  title:'수동 수송 (Passive transport): 에너지 없이',
  body:`<ul><li><b>Simple diffusion</b>: 농도가 높은 곳 → 낮은 곳. 예: 폐포에서 혈액으로 O₂.</li>
<li><b>Facilitated diffusion</b>: 농도 차이를 따라가지만 채널이나 운반 단백질의 도움을 받음. 예: 포도당 운반체, 이온 채널.</li>
<li><b>Osmosis</b>: 선택적 투과막을 지나는 <b>물</b>의 확산. 물은 용질(solute) 농도가 <b>더 높은</b> 쪽으로 이동한다.</li>
<li><b>Filtration</b>: <b>압력</b>으로 물과 작은 용질을 밀어냄. 예: 모세혈관에서 혈압이 혈장을 조직으로 밀어냄, 신장의 사구체 여과.</li></ul>`},
 {q:'적혈구를 진한 소금물, 혈장과 같은 농도의 소금물, 순수한 물에 각각 넣으면 어떻게 될까?',
  hint:'물은 세포 안과 밖 중 용질이 더 많은 쪽으로 간다.',
  title:'장성 (Tonicity)',
  body:`<div class="tbl"><table><tr><th>용액</th><th>세포 밖 용질</th><th>물의 이동</th><th>적혈구</th></tr>
<tr><td><b>Isotonic</b> (예: 0.9% NaCl)</td><td>세포 안과 같음</td><td>순이동 없음</td><td>모양 유지</td></tr>
<tr><td><b>Hypotonic</b> (예: 순수한 물)</td><td>더 적음</td><td>세포 안으로</td><td>부풀다가 터짐 (<b>hemolysis</b>)</td></tr>
<tr><td><b>Hypertonic</b> (진한 소금물)</td><td>더 많음</td><td>세포 밖으로</td><td>쪼그라듦 (<b>crenation</b>)</td></tr></table></div>`},
 {q:'세포 안에는 K⁺가 많고 밖에는 Na⁺가 많다. 확산만 있다면 언젠가 같아질 텐데, 이 차이는 어떻게 유지될까?',
  hint:'농도 차이를 거슬러 옮기려면 에너지(ATP)가 든다.',
  title:'능동 수송 (Active transport)',
  body:`<ul><li><b>Na⁺/K⁺ pump (Na⁺/K⁺-ATPase)</b>: ATP 1개를 써서 <b>Na⁺ 3개를 밖으로, K⁺ 2개를 안으로</b> 옮긴다. 이 농도 차이가 신경·근육 신호의 바탕이 된다(10단원).</li>
<li><b>Vesicular transport</b>: 큰 물질을 막 주머니로 옮김. <b>Endocytosis</b>(phagocytosis 세포 먹기, pinocytosis 세포 마시기, receptor-mediated), <b>exocytosis</b>(분비).</li></ul>`}
],
solve:`<ol>
<li><b>순수한 물은 hypotonic</b>이다. 혈관에 많이 들어가면 혈장의 용질 농도가 낮아지고, 물이 삼투로 적혈구 안으로 들어가 부풀다가 터진다(hemolysis). 0.9% NaCl은 혈장과 장성이 비슷한 <b>isotonic</b> 용액이라 세포 부피를 바꾸지 않으면서 수분을 보충한다.</li>
<li><b>부종</b>: 모세혈관에서는 혈압이 액체를 조직으로 밀어내고(<b>filtration</b>), 혈장 단백질(주로 albumin)이 만드는 삼투압이 액체를 혈관으로 다시 끌어당긴다(<b>osmosis</b>). 정맥 쪽 압력이 높아지거나, 혈장 단백질이 줄거나, 모세혈관이 새면 균형이 깨져 조직 사이(interstitial space)에 액체가 쌓인다.</li>
<li>초음파에서 본 "지방층 사이에 스민 액체"가 바로 피하조직의 조직 사이 공간에 쌓인 액체다.</li>
</ol>`,
sono:`<p>피하 부종은 초음파에서 지방 소엽 사이로 액체 띠가 그물처럼 보이며, 흔히 "cobblestone" 모양이라고 부릅니다. 다리가 부은 환자는 정맥 혈전(DVT) 검사로 오는 경우가 많아서, 부종이 왜 생기는지 아는 것이 검사 이유를 이해하는 출발점이 됩니다.</p>`,
quiz:[
 {q:'인지질 이중층을 가장 쉽게 그냥 통과하는 것은?',o:['Na⁺','Glucose','O₂','Protein'],a:2,e:'작고 비극성인 O₂, CO₂는 이중층을 직접 통과한다.'},
 {q:'Hypertonic 용액에 넣은 적혈구는?',o:['부풀어 터진다','쪼그라든다 (crenation)','변화 없다','분열한다'],a:1,e:'밖의 용질이 더 많아 물이 빠져나가 쪼그라든다.'},
 {q:'Na⁺/K⁺ pump가 ATP 1개로 옮기는 것은?',o:['Na⁺ 2개 밖, K⁺ 3개 안','Na⁺ 3개 밖, K⁺ 2개 안','Na⁺ 3개 안, K⁺ 2개 밖','Na⁺ 1개 밖, K⁺ 1개 안'],a:1,e:'3 Na⁺ out, 2 K⁺ in.'},
 {q:'세포의 ATP를 대부분 만드는 소기관은?',o:['Golgi apparatus','Lysosome','Mitochondrion','Ribosome'],a:2,e:'Mitochondria가 세포호흡으로 ATP 대부분을 만든다.'},
 {q:'모세혈관에서 혈압이 액체를 조직으로 밀어내는 과정은?',o:['Osmosis','Filtration','Active transport','Exocytosis'],a:1,e:'압력에 의한 이동은 filtration.'}
],
terms:[['세포막','plasma membrane',''],['인지질 이중층','phospholipid bilayer',''],['선택적 투과성','selectively permeable',''],['확산 / 촉진 확산','diffusion / facilitated diffusion',''],['삼투','osmosis',''],['여과','filtration',''],['등장 / 저장 / 고장','isotonic / hypotonic / hypertonic',''],['용혈','hemolysis',''],['세포내 섭취 / 세포외 배출','endocytosis / exocytosis',''],['부종','edema','']],
check:['피하 부종의 "cobblestone" 표현은 초음파 문헌에서 흔히 쓰이는 묘사로 소개했습니다. 실습 기관에서 쓰는 표현은 (확인 필요)']
}
);
