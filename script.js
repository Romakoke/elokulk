const weeks = [
  {
    title: 'Көміртек элементі және табиғаттағы таралуы',
    problem: 'Неліктен көміртек тірі ағзалар мен табиғаттағы негізгі элементтердің бірі саналады?',
    method: 'Көміртектің периодтық жүйедегі орны, атом құрылысы, валенттілігі және табиғаттағы айналымы түсіндіріледі. Оқушы көміртектің биосферадағы маңызын талдайды.',
    lab: 'Көміртектің табиғаттағы айналымын интерактивті схема арқылы қарастыру.',
    task: ['Көміртектің 3 маңызды қасиетін жазыңыз.', 'Көміртек айналымының қысқаша схемасын құрастырыңыз.', 'Көміртек болмаса табиғатта қандай өзгеріс болатынын түсіндіріңіз.']
  },
  {
    title: 'Көміртектің аллотропиялық түрөзгерістері',
    problem: 'Бір элемент неге әртүрлі қасиет көрсете алады?',
    method: 'Алмаз, графит, фуллерен және графеннің құрылысы салыстырылады. Құрылым мен қасиет арасындағы байланыс проблемалық сұрақтар арқылы ашылады.',
    lab: 'Алмаз бен графиттің кристалдық тор модельдерін салыстыру.',
    task: ['Алмаз бен графиттің айырмашылығын кестемен көрсетіңіз.', 'Графеннің қолданылу саласын атаңыз.', 'Құрылым қасиетке қалай әсер ететінін дәлелдеңіз.']
  },
  {
    title: 'Көміртек оксидтері: CO және CO₂',
    problem: 'Неге CO қауіпті, ал CO₂ күнделікті өмірде жиі кездеседі?',
    method: 'Көміртек монооксиді мен диоксидінің құрылысы, алынуы, қасиеті және адам ағзасына әсері қарастырылады.',
    lab: 'CO₂ газын анықтау тәжірибесін виртуалды түрде орындау.',
    task: ['CO және CO₂ қасиеттерін салыстырыңыз.', 'CO₂ анықтау реакциясын жазыңыз.', 'CO улануының алдын алу жолдарын көрсетіңіз.']
  },
  {
    title: 'Көмір қышқылы және карбонаттар',
    problem: 'Неліктен әктас қышқылмен әрекеттескенде газ бөлінеді?',
    method: 'Көмір қышқылының тұрақсыздығы, карбонат және гидрокарбонат тұздарының қасиеттері түсіндіріледі.',
    lab: 'Карбонаттарға қышқыл әсерін бақылау.',
    task: ['Карбонаттарға сапалық реакция жазыңыз.', 'Әктас пен тұз қышқылы реакция теңдеуін құрыңыз.', 'Карбонаттардың тұрмыста қолданылуын атаңыз.']
  },
  {
    title: 'Органикалық химияға кіріспе',
    problem: 'Көміртек неге миллиондаған органикалық қосылыс түзе алады?',
    method: 'Органикалық заттардың ерекшелігі, көміртектің тізбек түзу қабілеті және химиялық байланыс түрлері түсіндіріледі.',
    lab: 'Органикалық молекулалардың 3D моделін құрастыру.',
    task: ['Органикалық заттарға 5 мысал келтіріңіз.', 'Көміртектің тізбек түзу себебін түсіндіріңіз.', 'Метан молекуласының құрылымын сипаттаңыз.']
  },
  {
    title: 'Көмірсутектер: алкандар',
    problem: 'Неге метан жанғанда энергия көп бөлінеді?',
    method: 'Алкандардың жалпы формуласы, гомологтық қатары, жану реакциясы және қолданылуы қарастырылады.',
    lab: 'Метанның жану реакциясын виртуалды бақылау.',
    task: ['Алкандардың жалпы формуласын жазыңыз.', 'Метанның жану теңдеуін теңестіріңіз.', 'Алкандардың қолданылу саласын атаңыз.']
  },
  {
    title: 'Қанықпаған көмірсутектер',
    problem: 'Қос байланыс заттың реакцияға түсу қабілетін қалай өзгертеді?',
    method: 'Алкендер мен алкиндердің құрылысы, қос және үш байланыс, қосылу реакциялары түсіндіріледі.',
    lab: 'Этеннің бром суымен әрекеттесуін модельдеу.',
    task: ['Алкен мен алкин айырмашылығын жазыңыз.', 'Этеннің қосылу реакциясына мысал келтіріңіз.', 'Қанықпаған көмірсутектер неге белсенді екенін түсіндіріңіз.']
  },
  {
    title: 'Ароматты көмірсутектер',
    problem: 'Бензол неге ерекше тұрақты қосылыс?',
    method: 'Бензол сақинасы, ароматтылық, қолданылуы және қауіпсіздік мәселелері қарастырылады.',
    lab: 'Бензол молекуласының құрылымдық моделін талдау.',
    task: ['Бензол формуласын жазыңыз.', 'Ароматты көмірсутектердің ерекшелігін түсіндіріңіз.', 'Бензолмен жұмыс істеудегі қауіпсіздік ережесін көрсетіңіз.']
  },
  {
    title: 'Көміртек қосылыстарының экологияға әсері',
    problem: 'Көміртек қосылыстары климатқа қалай әсер етеді?',
    method: 'Парниктік газдар, көміртек ізі, жану өнімдері және экологиялық проблемалар талданады.',
    lab: 'CO₂ мөлшерінің артуы мен температура өзгерісін виртуалды модельдеу.',
    task: ['Көміртек ізі ұғымын түсіндіріңіз.', 'CO₂ азайтудың 3 жолын ұсыныңыз.', 'Жану процесінің экологиялық әсерін сипаттаңыз.']
  },
  {
    title: 'Қорытынды жоба: көміртек химиясы',
    problem: 'Көміртек химиясы күнделікті өмірде қандай рөл атқарады?',
    method: 'Оқушылар өткен тақырыптарды біріктіріп, шағын зерттеу немесе презентация дайындайды. Проблемалық сұраққа дәлелді жауап береді.',
    lab: 'Таңдалған көміртек қосылысына виртуалды зерттеу жүргізу.',
    task: ['Көміртек қосылысы бойынша шағын жоба дайындаңыз.', 'Қасиеті, қолданылуы, зияны немесе пайдасын көрсетіңіз.', 'Қорытындыны 5-7 сөйлеммен жазыңыз.']
  }
];

const weekList = document.getElementById('weekList');
const weeksContainer = document.getElementById('weeksContainer');
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menuBtn');
const startBtn = document.getElementById('startBtn');
const printBtn = document.getElementById('printBtn');

function renderWeeks() {
  weeks.forEach((week, index) => {
    const number = index + 1;

    const navBtn = document.createElement('button');
    navBtn.className = 'week-link';
    navBtn.innerHTML = `<span>${number}</span> ${number}-апта`;
    navBtn.addEventListener('click', () => scrollToWeek(number));
    weekList.appendChild(navBtn);

    const card = document.createElement('article');
    card.className = `week-card ${index === 0 ? 'open' : ''}`;
    card.id = `week-${number}`;
    card.innerHTML = `
      <div class="week-header">
        <div class="week-title">
          <div class="week-number">${number}</div>
          <div>
            <h3>${number}-апта. ${week.title}</h3>
            <p>Проблемалық сұрақ: ${week.problem}</p>
          </div>
        </div>
        <div class="toggle-icon">+</div>
      </div>
      <div class="week-body">
        <div class="lesson-grid">
          <div class="lesson-box">
            <h4>🧪 Лаборатория методикасы</h4>
            <p>${week.method}</p>
          </div>
          <div class="lesson-box">
            <h4>💻 Виртуалды лаборатория</h4>
            <p>${week.lab}</p>
            <a class="lab-link" href="https://phet.colorado.edu/kk/" target="_blank" rel="noopener">Виртуалды лабораторияны ашу</a>
          </div>
          <div class="lesson-box">
            <h4>📝 Тапсырма</h4>
            <ul>${week.task.map(item => `<li>${item}</li>`).join('')}</ul>
            <div class="task-area">
              <textarea placeholder="Оқушы жауабын осы жерге жаза алады..."></textarea>
              <button class="save-btn" onclick="saveAnswer(${number})">Жауапты сақтау</button>
            </div>
          </div>
        </div>
      </div>
    `;

    card.querySelector('.week-header').addEventListener('click', () => {
      card.classList.toggle('open');
    });

    weeksContainer.appendChild(card);
  });
}

function scrollToWeek(number) {
  const target = document.getElementById(`week-${number}`);
  document.querySelectorAll('.week-link').forEach((btn, i) => {
    btn.classList.toggle('active', i + 1 === number);
  });
  target.classList.add('open');
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  sidebar.classList.remove('show');
}

function saveAnswer(number) {
  const card = document.getElementById(`week-${number}`);
  const textarea = card.querySelector('textarea');
  localStorage.setItem(`week-${number}-answer`, textarea.value);
  alert(`${number}-аптаның жауабы сақталды`);
}

function loadSavedAnswers() {
  weeks.forEach((_, index) => {
    const number = index + 1;
    const saved = localStorage.getItem(`week-${number}-answer`);
    const card = document.getElementById(`week-${number}`);
    if (saved && card) {
      card.querySelector('textarea').value = saved;
    }
  });
}

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('show');
});

startBtn.addEventListener('click', () => scrollToWeek(1));
printBtn.addEventListener('click', () => window.print());

renderWeeks();
loadSavedAnswers();
