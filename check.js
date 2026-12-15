
const T = {
  ar:{subtitle:"Model 1 — التنبؤ بالمرض من الأعراض والبيانات السريرية",connecting:"جاري الاتصال بالنظام…",ready:"النظام جاهز",starting:"النظام بيبدأ، استنى ثواني",basic:"بيانات أساسية",age:"العمر (سنة)",bmi:"مؤشر كتلة الجسم BMI",gender:"النوع",male:"ذكر",female:"أنثى",symptoms:"اختر الأعراض الموجودة",analyze:"حلّل الأعراض",analyzing:"جاري التحليل…",example:"مثال جاهز",clear:"مسح الكل",resultTitle:"نتيجة التحليل",disease:"المرض",prob:"الاحتمال",disclaimer:"النتيجة دي فكرة مبدئية من الأعراض فقط، ومش تشخيص نهائي. التشخيص الصح محتاج كشف طبي وفحوصات وأشعة. لو الأعراض شديدة أو بتزيد، روح لأقرب مستشفى أو كلم الإسعاف 123.",selected:"أعراض مختارة",badgeDiseases:"11 مرض",badgeFeatures:"61 خاصية",detailsTitle:"تفاصيل الحالة",err:"حصلت مشكلة في التحليل، جرّب تاني بعد ثواني.",rank:"الاحتمال"},
  en:{subtitle:"Model 1 — Disease prediction from symptoms & clinical data",connecting:"Connecting…",ready:"System ready",starting:"System is starting, wait a few seconds",basic:"Basic data",age:"Age (years)",bmi:"Body Mass Index (BMI)",gender:"Gender",male:"Male",female:"Female",symptoms:"Select present symptoms",analyze:"Analyze symptoms",analyzing:"Analyzing…",example:"Load example",clear:"Clear all",resultTitle:"Analysis result",disease:"Disease",prob:"Probability",disclaimer:"This result is an initial idea from symptoms only, not a final diagnosis. A correct diagnosis needs a medical examination, tests and imaging. If symptoms are severe or worsening, go to the nearest hospital or call ambulance 123.",selected:"symptoms selected",badgeDiseases:"11 diseases",badgeFeatures:"61 features",detailsTitle:"Condition details",err:"Analysis failed, please try again in a few seconds.",rank:"Probability"}
};
const GROUPS = [
  {ar:"أعراض عامة",en:"General symptoms",items:[["fever","حرارة","Fever"],["chills","رعشة / قشعريرة","Chills"],["fatigue","إرهاق","Fatigue"],["weakness","ضعف عام","Weakness"],["weight_loss","فقدان وزن","Weight loss"],["loss_of_appetite","فقدان شهية","Loss of appetite"],["night_sweats","عرق ليلي","Night sweats"]]},
  {ar:"أعراض تنفسية",en:"Respiratory symptoms",items:[["cough","كحة","Cough"],["chronic_cough","كحة مزمنة","Chronic cough"],["dry_cough","كحة جافة","Dry cough"],["productive_cough","كحة ببلغم","Productive cough"],["sputum","بلغم","Sputum"],["hemoptysis","كحة بدم","Coughing blood"],["shortness_of_breath","ضيق نفس","Shortness of breath"],["breathlessness","نهجان","Breathlessness"],["wheezing","صفير في الصدر","Wheezing"],["rapid_breathing","تنفس سريع","Rapid breathing"],["difficulty_breathing","صعوبة في التنفس","Difficulty breathing"]]},
  {ar:"أعراض صدر وقلب",en:"Chest & heart symptoms",items:[["chest_pain","ألم في الصدر","Chest pain"],["pleuritic_chest_pain","ألم صدر مع النفس","Pleuritic chest pain"],["chest_tightness","ضيق في الصدر","Chest tightness"],["chest_pressure","ضغط في الصدر","Chest pressure"],["cyanosis","زرقة في الشفايف","Cyanosis"],["rapid_heart_rate","ضربات قلب سريعة","Rapid heart rate"],["hoarseness","بحة في الصوت","Hoarseness"]]},
  {ar:"علامات تانية",en:"Other signs",items:[["leg_swelling","تورم في الرجلين","Leg swelling"],["abdominal_swelling","تورم في البطن","Abdominal swelling"],["orthopnea","ضيق نفس عند النوم","Orthopnea"],["clubbing","تعجّر الأصابع","Finger clubbing"],["exercise_intolerance","تعب سريع مع المجهود","Exercise intolerance"]]},
  {ar:"تاريخ مرضي",en:"Medical history",items:[["smoking_history","تدخين","Smoking history"],["asbestos_exposure","تعرض للأسبستوس","Asbestos exposure"],["tb_exposure","مخالطة حالة سل","TB exposure"],["recent_surgery","عملية جراحية حديثة","Recent surgery"],["immobility","قلة حركة","Immobility"],["chronic_lung_history","مرض رئوي مزمن","Chronic lung history"]]}
];
const AR = {"Atelectasis":"انخماص الرئة","Cardiomegaly":"تضخم القلب","Emphysema":"انتفاخ الرئة","Lung Cancer":"سرطان الرئة","Normal / No Finding":"طبيعي / لا يوجد مرض","Pleural Effusion":"ارتشاح بلوري","Pneumonia":"التهاب رئوي","Pneumothorax":"استرواح صدري","Pulmonary Edema":"وذمة رئوية","Pulmonary Fibrosis":"تليف رئوي","Tuberculosis (TB)":"سل رئوي"};

const INFO = {
"Atelectasis":{short:"انكماش جزء من الرئة",det:"انكماش جزء من الرئة يعني حتة من الرئة مش مفتوحة بالهوا كويس فحجمها بيقل. بيحصل غالبًا لما بلغم يسد مجرى هوا، أو بعد عملية لما التنفس يبقى سطحي بسبب الألم، أو لما سائل أو كتلة يضغطوا على الرئة. الأعراض اللي بتخلي النموذج يشتبه فيه: ضيق نفس وكحة وألم صدر، خصوصًا بعد عملية حديثة أو مع بلغم كتير. بيتلخبط مع الالتهاب الرئوي والسائل حوالين الرئة لأن الأعراض قريبة. التأكيد بيبقى بأشعة صدر وفحص طبي، وأحيانًا منظار شعب هوائية لو السبب انسداد. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج فحص وأشعة."},
"Cardiomegaly":{short:"تضخم القلب",det:"تضخم القلب يعني عضلة القلب كبرت عن حجمها الطبيعي، وده بيحصل مع ضغط الدم العالي لفترة طويلة أو ضعف عضلة القلب أو مشاكل صمامات. الأعراض اللي بتخلي النموذج يشتبه فيه: ضيق نفس بيزيد مع النوم، تعب سريع مع المجهود، تورم رجلين، وخفقان. بيتلخبط مع وذمة الرئة والسائل حوالين الرئة لأنهم بييجوا مع ضعف القلب. التأكيد بيبقى بأشعة صدر ورسم قلب وموجات صوتية على القلب. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج فحص قلب وفحوصات."},
"Emphysema":{short:"انتفاخ الرئة",det:"انتفاخ الرئة يعني الحويصلات الهوائية الصغيرة اتدمرت، فالرئة بقت منتفخة ومليانة هوا محبوس. أشهر سبب التدخين، وكمان التعرض الطويل لدخان وتراب. الأعراض اللي بتخلي النموذج يشتبه فيه: ضيق نفس بيزيد مع المجهود، كحة مزمنة، صفير في الصدر، وفقدان وزن، خصوصًا مع تاريخ تدخين. بيتلخبط مع الالتهاب المزمن والتليف لأن الكحة وضيق النفس مشتركين. التأكيد بيبقى بوظائف تنفس وأشعة صدر أو مقطعية. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج وظائف تنفس وفحص طبي."},
"Lung Cancer":{short:"سرطان الرئة",det:"سرطان الرئة يعني نمو غير طبيعي لخلايا في الرئة. التدخين هو أكبر عامل خطورة، وكمان التعرض للأسبستوس وبعض المواد. الأعراض اللي بتخلي النموذج يشتبه فيه: كحة مستمرة، كحة بدم، فقدان وزن، فقدان شهية، وألم صدر، خصوصًا مع تدخين أو تعرض للأسبستوس. بيتلخبط مع السل والالتهاب المزمن لأن الأعراض متشابهة، وعشان كده أي كحة بدم أو فقدان وزن غير مفسر محتاج تقييم طبي سريع. التأكيد بيبقى بأشعة مقطعية وخزعة. النموذج بيتوقع المرض من الأعراض بس، ومش بيقدر يؤكد أو ينفي سرطان، والتشخيص الحقيقي محتاج فحوصات متخصصة."},
"Normal / No Finding":{short:"طبيعي / لا يوجد مرض",det:"النتيجة دي معناها إن الأعراض المدخلة مش بتشير لمرض صدري من الأمراض اللي النموذج اتدرب عليها. ده ممكن يحصل لو مفيش أعراض أصلًا، أو الأعراض بسيطة ومش مكونة نمط مرضي واضح. خلي بالك: النتيجة الطبيعية من النموذج مش معناها إن مفيش مرض أكيد، لأن النموذج بيعتمد على الأعراض اللي اتكتبت بس، ولو الأعراض ناقصة أو المرض في أوله ممكن ما يبانش. لو في أعراض مستمرة أو بتزيد، الكشف الطبي هو الأساس. النموذج بيتوقع من الأعراض بس، والتشخيص الحقيقي محتاج فحص طبي."},
"Pleural Effusion":{short:"سائل حوالين الرئة",det:"السائل حوالين الرئة يعني سائل متجمع في الفراغ بين الرئة وجدار الصدر. أسبابه ضعف القلب، أو التهاب وعدوى في الصدر، أو مشاكل كلى وكبد، وأحيانًا أورام أو سل. الأعراض اللي بتخلي النموذج يشتبه فيه: ضيق نفس بيزيد مع النوم على الضهر، كحة، وألم صدر، وسخونية لو السبب عدوى. بيتلخبط مع انكماش الرئة ووذمة الرئة. التأكيد بيبقى بأشعة صدر وموجات صوتية، وأحيانًا تحليل عينة من السائل. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج أشعة وفحص طبي."},
"Pneumonia":{short:"التهاب رئوي",det:"الالتهاب الرئوي يعني عدوى في الرئة بتخلي الحويصلات الهوائية تمتلئ بسائل وخلايا التهاب. سببه غالبًا بكتيريا أو فيروسات. الأعراض اللي بتخلي النموذج يشتبه فيه: سخونية ورعشة وكحة ببلغم وضيق نفس وألم صدر بيزيد مع النفس. بيتلخبط مع السل والارتشاح ووذمة الرئة لأن الأعراض قريبة. بيقلق لو النفس صعب أو في زرقة أو إرهاق شديد، وساعتها محتاج تقييم سريع. التأكيد بيبقى بأشعة صدر وتحاليل دم وبلغم. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج فحص وأشعة."},
"Pneumothorax":{short:"هوا حوالين الرئة",det:"الهوا حوالين الرئة يعني هوا اتسرب للفراغ اللي حوالين الرئة فبيضغط عليها ويخليها تنكمش. بيحصل من انفجار فقاعة هوا صغيرة على سطح الرئة، أو إصابة في الصدر، أو إجراء طبي، أو مرض رئوي مزمن. الأعراض اللي بتخلي النموذج يشتبه فيه: ألم صدر مفاجئ وضيق نفس وتنفس سريع. دي ممكن تبقى حالة طارئة لو النفس بيصعب بسرعة أو في زرقة، وساعتها لازم مستشفى فورًا أو إسعاف 123. التأكيد بيبقى بأشعة صدر. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج فحص وأشعة."},
"Pulmonary Edema":{short:"سائل زيادة في الرئة",det:"سائل زيادة في الرئة يعني سائل اتجمع جوه نسيج الرئة والحويصلات الهوائية. أشهر سبب ضعف القلب، وكمان فشل الكلى أو عدوى شديدة. الأعراض اللي بتخلي النموذج يشتبه فيه: ضيق نفس بيزيد مع النوم، صحيان مفاجئ من النوم بسبب النفس، كحة وصفير، وتورم رجلين. ضيق النفس الشديد المفاجئ حالة طارئة ومحتاج مستشفى فورًا. بيتلخبط مع الالتهاب الرئوي وتضخم القلب. التأكيد بيبقى بأشعة صدر ورسم قلب وتحاليل. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج فحص طبي سريع."},
"Pulmonary Fibrosis":{short:"تليّف الرئة",det:"تليّف الرئة يعني نسيج الرئة بقى ناشف ومليان ندوب بدل ما يكون طري ومرن، فالتنفس بيبقى أصعب مع الوقت. أسبابه تليف مجهول السبب، أو أمراض مناعية، أو تعرض لتراب ومواد معينة، أو بعض الأدوية، أو بعد التهاب شديد. الأعراض اللي بتخلي النموذج يشتبه فيه: كحة ناشفة مستمرة، ضيق نفس مع المجهود، تعب، وأحيانًا تعجّر في الأصابع. بيتلخبط مع انتفاخ الرئة والالتهاب المزمن. التأكيد بيبقى بأشعة مقطعية ووظائف تنفس. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج فحوصات متخصصة."},
"Tuberculosis (TB)":{short:"سل رئوي",det:"السل الرئوي عدوى بكتيرية بتأثر على الرئة وبتتنقل عن طريق الهوا من شخص مصاب. الأعراض اللي بتخلي النموذج يشتبه فيه: كحة مزمنة، كحة بدم، سخونية، عرق ليلي، فقدان وزن، وفقدان شهية، خصوصًا مع مخالطة حالة سل. بيتلخبط مع سرطان الرئة والالتهاب المزمن لأن الأعراض متشابهة. السل مرض قابل للعلاج بأدوية لفترة محددة، لكنه محتاج تشخيص وتحاليل بلغم وأشعة، ومهم ما يتأخرش عشان ما يعديش غيره. النموذج بيتوقع المرض من الأعراض بس، والتشخيص الحقيقي محتاج تحليل بلغم وأشعة."}
};

const INFO_EN = {
"Atelectasis":{short:"Collapsed part of the lung",det:"Atelectasis means part of the lung is not filled with air properly, so its volume shrinks. It often happens when mucus blocks an airway, after surgery when breathing is shallow because of pain, or when fluid or a mass presses on the lung. Symptoms that make the model suspect it: shortness of breath, cough and chest pain, especially after recent surgery or with a lot of sputum. It can be confused with pneumonia and pleural effusion because the symptoms are similar. Confirmation is by chest X-ray and medical examination, and sometimes bronchoscopy if the cause is a blockage. The model predicts from symptoms only; a real diagnosis needs examination and imaging."},
"Cardiomegaly":{short:"Enlarged heart",det:"Cardiomegaly means the heart muscle has grown larger than its normal size, which happens with long-standing high blood pressure, weak heart muscle, or valve problems. Symptoms that make the model suspect it: shortness of breath that worsens when lying down, getting tired quickly with effort, leg swelling, and palpitations. It can be confused with pulmonary edema and pleural effusion because they occur with heart weakness. Confirmation is by chest X-ray, ECG, and echocardiography. The model predicts from symptoms only; a real diagnosis needs cardiac examination and tests."},
"Emphysema":{short:"Emphysema",det:"Emphysema means the tiny air sacs have been destroyed, so the lung becomes overinflated and full of trapped air. The most common cause is smoking, as well as long exposure to smoke and dust. Symptoms that make the model suspect it: shortness of breath that increases with effort, chronic cough, wheezing, and weight loss, especially with a smoking history. It can be confused with chronic bronchitis and fibrosis because cough and breathlessness are shared. Confirmation is by lung function tests and chest X-ray or CT. The model predicts from symptoms only; a real diagnosis needs lung function tests and medical examination."},
"Lung Cancer":{short:"Lung cancer",det:"Lung cancer means abnormal growth of cells in the lung. Smoking is the biggest risk factor, as well as exposure to asbestos and some other substances. Symptoms that make the model suspect it: persistent cough, coughing blood, weight loss, loss of appetite, and chest pain, especially with smoking or asbestos exposure. It can be confused with tuberculosis and chronic inflammation because the symptoms are similar, so any coughing of blood or unexplained weight loss needs prompt medical evaluation. Confirmation is by CT scan and biopsy. The model predicts from symptoms only and cannot confirm or rule out cancer; a real diagnosis needs specialized tests."},
"Normal / No Finding":{short:"Normal / No disease",det:"This result means the entered symptoms do not point to a chest disease among the diseases the model was trained on. This can happen if there are no symptoms at all, or the symptoms are mild and do not form a clear disease pattern. Note: a normal result from the model does not guarantee there is no disease, because the model relies only on the symptoms entered, and if symptoms are incomplete or the disease is at an early stage it may not show. If symptoms persist or worsen, medical examination is the basis. The model predicts from symptoms only; a real diagnosis needs medical examination."},
"Pleural Effusion":{short:"Fluid around the lung",det:"Pleural effusion means fluid has collected in the space between the lung and the chest wall. Its causes include heart weakness, chest inflammation or infection, kidney or liver problems, and sometimes tumors or tuberculosis. Symptoms that make the model suspect it: shortness of breath that worsens when lying on the back, cough, chest pain, and fever if the cause is infection. It can be confused with atelectasis and pulmonary edema. Confirmation is by chest X-ray and ultrasound, and sometimes analysis of a fluid sample. The model predicts from symptoms only; a real diagnosis needs imaging and medical examination."},
"Pneumonia":{short:"Pneumonia",det:"Pneumonia means an infection in the lung that makes the air sacs fill with fluid and inflammatory cells. It is usually caused by bacteria or viruses. Symptoms that make the model suspect it: fever, chills, cough with sputum, shortness of breath, and chest pain that increases with breathing. It can be confused with tuberculosis, pleural effusion, and pulmonary edema because the symptoms are similar. It is concerning if breathing is difficult, there is cyanosis, or severe exhaustion, in which case prompt evaluation is needed. Confirmation is by chest X-ray and blood and sputum tests. The model predicts from symptoms only; a real diagnosis needs examination and imaging."},
"Pneumothorax":{short:"Air around the lung",det:"Pneumothorax means air has leaked into the space around the lung, pressing on it and making it collapse. It happens from a small air blister bursting on the lung surface, a chest injury, a medical procedure, or chronic lung disease. Symptoms that make the model suspect it: sudden chest pain, shortness of breath, and rapid breathing. This can be an emergency if breathing becomes difficult quickly or there is cyanosis, in which case go to hospital immediately or call ambulance 123. Confirmation is by chest X-ray. The model predicts from symptoms only; a real diagnosis needs examination and imaging."},
"Pulmonary Edema":{short:"Excess fluid in the lung",det:"Pulmonary edema means fluid has collected inside the lung tissue and air sacs. The most common cause is heart weakness, as well as kidney failure or severe infection. Symptoms that make the model suspect it: shortness of breath that worsens when lying down, waking suddenly from sleep because of breathlessness, cough and wheezing, and leg swelling. Sudden severe shortness of breath is an emergency and needs hospital immediately. It can be confused with pneumonia and cardiomegaly. Confirmation is by chest X-ray, ECG, and blood tests. The model predicts from symptoms only; a real diagnosis needs prompt medical examination."},
"Pulmonary Fibrosis":{short:"Pulmonary fibrosis",det:"Pulmonary fibrosis means the lung tissue has become stiff and full of scars instead of soft and elastic, so breathing becomes harder over time. Its causes include idiopathic fibrosis, autoimmune diseases, exposure to dust and certain substances, some medications, or a previous severe inflammation. Symptoms that make the model suspect it: persistent dry cough, shortness of breath with effort, fatigue, and sometimes finger clubbing. It can be confused with emphysema and chronic inflammation. Confirmation is by CT scan and lung function tests. The model predicts from symptoms only; a real diagnosis needs specialized tests."},
"Tuberculosis (TB)":{short:"Pulmonary tuberculosis",det:"Pulmonary tuberculosis is a bacterial infection affecting the lung, transmitted through the air from an infected person. Symptoms that make the model suspect it: chronic cough, coughing blood, fever, night sweats, weight loss, and loss of appetite, especially with contact with a TB case. It can be confused with lung cancer and chronic inflammation because the symptoms are similar. TB is treatable with medication for a defined period, but it needs diagnosis with sputum tests and X-ray, and should not be delayed so it does not spread to others. The model predicts from symptoms only; a real diagnosis needs sputum testing and imaging."}
};
function info(name){ return lang==="ar" ? INFO[name] : INFO_EN[name]; }
let lastResult=null;
let lang = "ar";
const groupsEl = document.getElementById("groups");
function buildGroups(){
  groupsEl.innerHTML="";
  GROUPS.forEach(g=>{
    const h=document.createElement("h3"); h.style.cssText="margin:1rem 0 .5rem;font-size:1rem;color:var(--color-navy)"; h.textContent = lang==="ar"?g.ar:g.en;
    const wrap=document.createElement("div"); wrap.className="chips";
    g.items.forEach(([name,ar,en])=>{
      const b=document.createElement("button"); b.type="button"; b.className="chip"; b.id="chip_"+name;
      b.innerHTML='<span class="tick">✓</span><span>'+(lang==="ar"?ar:en)+"</span>";
      b.onclick=()=>{ b.classList.toggle("on"); updateCount(); };
      wrap.appendChild(b);
    });
    groupsEl.appendChild(h); groupsEl.appendChild(wrap);
  });
}
function selected(name){ return document.getElementById("chip_"+name).classList.contains("on"); }
function updateCount(){
  let n=0; GROUPS.forEach(g=>g.items.forEach(([name])=>{ if(selected(name)) n++; }));
  document.getElementById("count").textContent = n + " " + T[lang].selected;
}
function applyLang(){
  document.documentElement.lang=lang; document.documentElement.dir = lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent = T[lang][el.dataset.i18n] || el.textContent; });
  document.getElementById("langBtn").textContent = lang==="ar" ? "English" : "العربية";
  const keep={}; GROUPS.forEach(g=>g.items.forEach(([name])=>{ const c=document.getElementById("chip_"+name); keep[name]=c&&c.classList.contains("on"); }));
  buildGroups();
  Object.entries(keep).forEach(([name,on])=>{ if(on) document.getElementById("chip_"+name).classList.add("on"); });
  updateCount();
  if(lastResult) renderResult(lastResult,false);
}
document.getElementById("langBtn").onclick=()=>{ lang = lang==="ar"?"en":"ar"; applyLang(); };
async function checkHealth(){
  try{ const r=await fetch("/health"); const j=await r.json();
    document.getElementById("dot").classList.toggle("ok", !!j.model_loaded);
    document.getElementById("statusText").textContent = j.model_loaded ? T[lang].ready : T[lang].starting;
  }catch(e){ document.getElementById("statusText").textContent=T[lang].starting; }
}
function collect(){
  const f={};
  GROUPS.forEach(g=>g.items.forEach(([name])=>{ f[name]=selected(name)?1:0; }));
  f.age=Number(document.getElementById("age").value||0);
  f.bmi=Number(document.getElementById("bmi").value||0);
  f.gender=Number(document.getElementById("gender").value);
  return f;
}
document.getElementById("clear").onclick=()=>{
  document.querySelectorAll(".chip.on").forEach(c=>c.classList.remove("on"));
  document.getElementById("result").style.display="none"; lastResult=null; updateCount();
};
document.getElementById("example").onclick=()=>{
  document.getElementById("clear").onclick();
  ["fever","night_sweats","weight_loss","chronic_cough","cough","productive_cough","sputum","hemoptysis","fatigue","loss_of_appetite","tb_exposure"].forEach(n=>document.getElementById("chip_"+n).classList.add("on"));
  document.getElementById("age").value=45; document.getElementById("bmi").value=19; document.getElementById("gender").value="1"; updateCount();
};
function renderResult(j,scroll=true){
const entries=Object.entries(j.probabilities||{});
const top3=document.getElementById("top3"); top3.innerHTML="";
entries.slice(0,3).forEach(([name,p],i)=>{
  const d=document.createElement("div"); d.className="rank"+(i===0?" first":"");
  d.innerHTML='<div class="n">'+T[lang].rank+" "+(i+1)+'</div><div class="name">'+(lang==="ar"?(AR[name]||name):name)+'</div><div class="en">'+(lang==="ar"?name:(AR[name]||""))+'</div><div class="pct">'+(p*100).toFixed(1)+"%</div>";
  top3.appendChild(d);
});
const topName=entries[0][0];
document.getElementById("topDetails").innerHTML="<strong>"+T[lang].detailsTitle+" — "+(lang==="ar"?(AR[topName]||topName):topName)+"</strong><br>"+(info(topName)?info(topName).det:"");
const tb=document.getElementById("tbody"); tb.innerHTML="";
entries.forEach(([name,p])=>{
  const tr=document.createElement("tr");
  tr.innerHTML="<td><strong>"+(lang==="ar"?(AR[name]||name):name)+"</strong><br><span style='color:var(--color-text-muted);font-size:.88rem'>"+(info(name)?info(name).short:"")+"</span>"+(info(name)?"<details style='margin-top:.4rem'><summary style='cursor:pointer;color:var(--color-teal-dark);font-weight:700'>"+T[lang].detailsTitle+"</summary><p style='line-height:1.9;margin:.4rem 0 0'>"+info(name).det+"</p></details>":"")+'</td><td class="barcell"><div class="bar"><i style="width:'+Math.max(p*100,0.6)+'%"></i></div></td><td class="p">'+(p*100).toFixed(1)+"%</td>";
  tb.appendChild(tr);
});
const res=document.getElementById("result"); res.style.display="block"; if(scroll) res.scrollIntoView({behavior:"smooth"});
}
document.getElementById("analyze").onclick=async()=>{
  const err=document.getElementById("err"); err.style.display="none";
  const btn=document.getElementById("analyze"); btn.disabled=true; btn.textContent=T[lang].analyzing;
  try{
    const r=await fetch("/predict",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({features:collect()})});
    const j=await r.json(); if(!r.ok) throw new Error("bad");
    lastResult=j; renderResult(j);
  }catch(e){ err.textContent=T[lang].err; err.style.display="block"; }
  btn.disabled=false; btn.textContent=T[lang].analyze;
};
applyLang(); checkHealth();
