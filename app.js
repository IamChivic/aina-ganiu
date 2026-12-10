// Navigation toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Year
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

// Testimonials
const quoteText = document.getElementById('quoteText');
const quoteName = document.getElementById('quoteName');
const quoteRole = document.getElementById('quoteRole');
const quotePortrait = document.getElementById('quotePortrait');
const switches = Array.from(document.querySelectorAll('.switch-pill'));
switches.forEach((btn) => {
  btn.addEventListener('click', () => {
    switches.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    quoteText.textContent = btn.dataset.quote;
    quoteName.textContent = btn.dataset.name;
    quoteRole.textContent = btn.dataset.role;
    quotePortrait.src = btn.dataset.img;
  });
});

// Contact form: compose a mailto so the static site can still send
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const topic = String(data.get('topic') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) {
      note.textContent = 'Add your name, email and message first.';
      return;
    }
    const subject = `${topic} — ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    note.textContent = 'Opening your email app…';
    window.location.href = `mailto:ainaganiu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// Full project index
const projects = [
  ['Home Energy Dashboard', 'Microsoft Fabric, Semantic Model', [['On request', '#contact']]],
  ['Electronic Sales Dashboard', 'Fabric, Power BI, DAX', [['Live report', 'https://app.fabric.microsoft.com/view?r=eyJrIjoiNGNlNWU0ZDAtY2JkMS00MTNiLTg0NGQtMmNmNmVlMGI5Yzg0IiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9']]],
  ['IT Service Ticket Dashboard', 'Power BI, DAX, Power Query', [['Live report', 'https://app.fabric.microsoft.com/view?r=eyJrIjoiN2IxZGQyOWItMjk0Yy00YzFmLTgzNjItYmY4NmFlMjM0OWRjIiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9']]],
  ['SYLA Sign Language App — ETL', 'Python, MongoDB, S3, Athena', [['Case study', 'https://www.linkedin.com/feed/update/urn:li:activity:7394252667356860416/']]],
  ['AdventureWorks Analysis', 'Fabric, SQL Server', [['Live report', 'https://app.fabric.microsoft.com/view?r=eyJrIjoiN2E1OTE4ZDEtY2I5MS00ODM1LTgyZTctNjkyYjIzZjUxMzAyIiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9'], ['Docs', 'https://github.com/Ainaganiu/AdventureWorks-Analysis-with-Microsoft-Fabric-and-SQL-Server/blob/main/README.md']]],
  ['Twitter Sentiment Analysis', 'Power BI, DAX, Storytelling', [['Live report', 'https://app.powerbi.com/view?r=eyJrIjoiMzMyMjYyNzEtYzQzZC00YjdjLTkyNTgtMDJlYzEyNjYyNGJmIiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9&embedImagePlaceholder=true'], ['Docs', 'https://github.com/Ainaganiu/SENTIMENT-ANALYSIS-WITH-POWER-BI-NIGERIA-ELECTION-TWEETS']]],
  ['Dreamy Tales — AI Bedtime Stories', 'Next.js, TypeScript, AI', [['Open app', 'https://bed-time-story.onrender.com/'], ['Code', 'https://github.com/Ainaganiu/Bed-Time-Story']]],
  ['Portfolio Webapp — Digital Twin', 'Next.js, TypeScript, Vercel', [['Live site', 'https://portfolio-webapp-smoky.vercel.app/'], ['Code', 'https://github.com/Ainaganiu/portfolio-webapp']]],
  ['Automated IT Ticket Classification', 'Python, OpenAI API, Pandas', [['Code', 'https://github.com/Ainaganiu/Automated-Classification-of-IT-Service-Tickets-Using-OpenAI-API']]],
  ['ATC Level Up Bootcamp — Lead Trainer', 'Power BI, Power Query, DAX', [['Playlist', 'https://www.youtube.com/watch?v=Zpx8TQASpAk&list=PLV0eoA2f4X5octcBHbrAVk8tRZQcqMjuv'], ['Deck', 'https://1wjwgf-my.sharepoint.com/:p:/g/personal/aina_1wjwgf_onmicrosoft_com/EZIErhiiPmhNi53qfvmQXT0BXz16JeNL6PmhiqgupInEZw?e=kbTpOU']]],
  ['Africa Unemployment Analysis', 'Power BI, DAX, Data Modelling', [['Live report', 'https://app.powerbi.com/view?r=eyJrIjoiMzdlZTVhNTAtZmUzMS00YzQ4LWFjMDQtMDU0MjM0MDFkNjI0IiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9']]],
  ['Game Data Analysis', 'Power BI, DAX, Power Query', [['Live report', 'https://app.powerbi.com/view?r=eyJrIjoiYjZkZGM1ZGYtN2FlOC00OTQyLTk0YTAtMDAyZTMyZjJjOGM0IiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9&pageName=ReportSection09f5d939b1169958a512'], ['Docs', 'https://github.com/Ainaganiu/Game-Industry-Analysis-Power']]],
  ['Nigerian Population ETL', 'Fabric, Python, SQL', [['Docs', 'https://github.com/Ainaganiu/DATA-ENGINEERING-WITH-MICROSOFT-FABRIC-A-CASE-OF-INGESTING-NIGERIAN-POPULATION-DATA-/blob/main/README.md'], ['Deck', 'https://www.dropbox.com/scl/fi/m1zhaik83vks3c7762om1/project_popu.pdf?rlkey=tbkoxxiez211ze9d172ok8x7t&dl=0']]],
  ['Adventure Works Report — DirectQuery', 'Power BI, DAX, SQL', [['Live report', 'https://app.powerbi.com/view?r=eyJrIjoiN2ZlZmIzMWItM2I1NC00MjMwLWFhOGItZTBlOWU3YjdjYTFiIiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9&embedImagePlaceholder=true&pageName=ReportSection']]],
  ['Entertainment Sentiment Analysis', 'Python, scikit-learn, NLP', [['Notebook', 'https://github.com/Ainaganiu/Entertainment-Sentiment-Analysis/blob/main/twiter_sentiment.ipynb']]],
  ['Superstore Dashboard', 'Power BI, Power Query, Excel', [['Live report', 'https://app.powerbi.com/view?r=eyJrIjoiNjA2YTVlMGUtNDMzMS00ZDk4LWFhN2EtYjM3YjRiYzE3NTViIiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9']]],
  ['CO₂ Data Extraction', 'Fabric DataMart, SQL', [['Docs', 'https://github.com/Ainaganiu/CO2-Data-Extraction-using-Semantic-Model-SQL-in-Microsoft-Fabric/blob/main/README.md']]],
  ['Customer Dashboard', 'Power BI, Power Query, ETL', [['Live report', 'https://app.powerbi.com/view?r=eyJrIjoiMzFjYTljYTYtOGY2Ni00ZTIwLTg5NTYtYWVjNDZmOGUyZGVlIiwidCI6IjUzNjJiMjkyLTI2ZGEtNGE2Yi05OWQ3LWM5ZjJiZWRiOWE2YyIsImMiOjh9']]],
  ['Superstore Dashboard — Excel', 'Excel, Power Query, Pivot', [['Workbook', 'https://www.dropbox.com/scl/fi/vo1rhneexe9idq53nmwwf/SuperStore-Data-Copy.xlsx?rlkey=8dgc2xgl1s2xrvjj4jzenc98j&dl=0']]],
  ['Python Data Structures & Algorithms', 'Python, Jupyter', [['Notebook', 'https://github.com/Ainaganiu/AI-SATURDAY-PYTHON-TRAINING-PORTFOLIO/blob/main/Week_1_Assignment.ipynb']]],
  ['House Price Prediction — Nigeria', 'Python, scikit-learn, Pandas', [['Notebook', 'https://github.com/Ainaganiu/House-Price-Prediction-in-Nigeria/blob/main/housing_prediction_challenge.ipynb']]],
  ['Customer Churn Prediction', 'Python, Logistic Regression', [['Notebook', 'https://github.com/Ainaganiu/Machine-Learning/blob/main/Logistic%20Regression/logistics_churn.ipynb']]],
  ['3-Statement Financial Modelling', 'Excel, Financial Modelling', [['Template', 'https://www.dropbox.com/scl/fi/hnq5tfufqij7kh8n7m06c/3-Statement-Model-Blank-Template.xlsx?rlkey=8o7dfe0ojgwvs5ek6gx2nsqts&dl=0']]],
  ['Retail Analysis — Quantium', 'Python, Pandas, Statistics', [['Task 1', 'https://github.com/Ainaganiu/Quantium-Analytic-Intenship/blob/main/Task1/Task1.ipynb'], ['Task 2', 'https://github.com/Ainaganiu/Quantium-Analytic-Intenship/blob/main/Task_2/Task2.ipynb']]],
  ['CO₂ Emission Prediction', 'Python, scikit-learn, Regression', [['Notebook', 'https://github.com/Ainaganiu/Machine-Learning/blob/main/Regression/multipReg.ipynb']]],
  ['Customer Segmentation — K-Means', 'Python, K-Means, Pandas', [['Notebook', 'https://github.com/Ainaganiu/Machine-Learning/blob/main/K-Means/K-means2.ipynb']]],
  ['SQL Data Extraction — AdventureWorks', 'SQL, Azure Data Studio', [['SQL sample', 'https://github.com/Ainaganiu/SQL-Code-Samples/blob/main/Multiple%20Tables%20-%206%20Creating%20a%20view.sql']]],
  ['Sauce & Spoon — Project Management', 'Agile, Stakeholder Management', [['Presentation', 'https://docs.google.com/presentation/d/1winbhPPNGrSyH19nFP12VD5dA5ORmyLB/edit?usp=sharing&ouid=104774786423854952089&rtpof=true&sd=true'], ['Artifacts', 'https://drive.google.com/drive/folders/1LSZ2yBwUb1x6wIrEq-qRCQ6qUWRZdqCd?usp=sharing']]],
];

const indexList = document.getElementById('projectIndex');
if (indexList) {
  indexList.innerHTML = projects
    .map(([title, tools, links]) => {
      const anchors = links
        .map(([label, href]) => {
          const external = href.startsWith('http');
          return `<a href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
        })
        .join('');
      return `<div class="index-row">
        <span class="index-title">${title}</span>
        <span class="index-tools">${tools}</span>
        <span class="index-links">${anchors}</span>
      </div>`;
    })
    .join('');
}
