"use strict";
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const root=document.documentElement;
let lang=root.lang==='en'?'en':'fr',rendered=false;

/* ---------- Adresse qui reçoit les messages du formulaire ---------- */
const MAIL='pelleter.cheun@gmail.com';
const FORM_ENDPOINT=`https://formsubmit.co/ajax/${MAIL}`;

/* ---------- Textes fixes de la page en anglais (le français est lu directement dans le HTML) ---------- */
const EN={
nav1:'Background',nav2:'Projects',nav3:'Skills',navc:'Contact me',
h1:'From raw <b>data</b> to <b>models</b> in production.',
hp:'Data Scientist / ML Engineer, trained in the rigour of research. I design and deploy machine learning, deep learning and generative AI models, from business need to production.',
hb1:'See my projects →',hb2:'Download my CV',hint:'Move your mouse',
l_about:'Background',ab_h:'Three years studying the brain, now I build models that learn.',
ab_p1:'During my PhD at <strong>INSERM</strong>, I studied the role of tPA in autism spectrum disorder, combining behavioural testing and <strong>single-nucleus transcriptomics</strong>. Analysing that data is what made me want to do it for a living.',
ab_p2:'Today I bridge both worlds: the rigour of research and AI engineering, from <strong>MRI segmentation</strong> to <strong>RAG assistants</strong>.',
st1b:'3 years',st1:'PhD at INSERM',st2:'first-author papers',st3:'data and AI projects',
l_work:'Featured projects',w_h:'Selected work',
w_p:'Three projects covering medical computer vision, generative AI and end-to-end ML, all the way to deployment. Click a project to see the details.',
w_note:'Card visuals are placeholder illustrations, to be replaced with screenshots of the projects.',
l_other:'Other projects',l_sk:'Skills',sk_h:'Toolbox',sk_p:'From notebook to production: explore, model, evaluate, deploy and monitor.',
l_res:'Research',cta:'Get in touch&nbsp;→',cv1:'CV · data version',cv2:'CV · research version',
f_name:'Name',f_sub:'Subject',f_send:'Send message →',ft_loc:'Grenoble · Lyon · remote',ft_top:'Back to top ↑'};

/* ---------- Petits textes utilisés par le script ---------- */
const UI={
fr:{title:'Cheun Pelleter — Data Scientist / ML Engineer',desc:'Portfolio de Cheun Pelleter, Data Scientist / ML Engineer : machine learning, deep learning, IA générative et MLOps, du besoin métier jusqu\'à la production.',
light:'Mode clair',dark:'Mode sombre',toLang:'Switch to English',show:'Afficher le détail du projet',hide:'Masquer le détail du projet',
ctx:'Contexte',did:'Ce que j\'ai fait',stats:'Chiffres clés',learn:'Ce que j\'en retiens',
fErr:'Merci de remplir votre nom, un email valide et votre message.',fSending:'Envoi en cours…',fOk:'Merci, votre message a bien été envoyé. Je vous réponds rapidement.',
fFail:'L\'envoi a échoué.',fMail:'Ouvrir votre messagerie',fAlt:'à la place.',fSubj:'Nouveau message'},
en:{title:'Cheun Pelleter — Data Scientist / ML Engineer',desc:'Portfolio of Cheun Pelleter, Data Scientist / ML Engineer: machine learning, deep learning, generative AI and MLOps, from business need to production.',
light:'Light mode',dark:'Dark mode',toLang:'Passer en français',show:'Show project details',hide:'Hide project details',
ctx:'Context',did:'What I did',stats:'Key figures',learn:'Key takeaway',
fErr:'Please fill in your name, a valid email and your message.',fSending:'Sending…',fOk:'Thank you, your message has been sent. I will get back to you shortly.',
fFail:'Sending failed.',fMail:'Open your email app',fAlt:'instead.',fSubj:'New message'}};

/* ---------- Mode jour / nuit ---------- */
const PAL={dark:{dot:'rgba(242,241,238,.55)',edge:'rgba(255,255,255,.07)',fire:'#5fd3b0',ac:'157,140,255',fr:'95,211,176',txt:'rgba(242,241,238,.8)',soft:'rgba(242,241,238,.35)',ring:'255,255,255',axis:'rgba(255,255,255,.2)',vg:'255,140,110'},
light:{dot:'rgba(28,27,31,.45)',edge:'rgba(28,27,31,.10)',fire:'#13906f',ac:'106,88,214',fr:'19,144,111',txt:'rgba(28,27,31,.8)',soft:'rgba(28,27,31,.3)',ring:'28,27,31',axis:'rgba(28,27,31,.25)',vg:'232,108,78'}};
let pal=PAL[root.dataset.theme==='light'?'light':'dark'];
const tg=document.getElementById('tg');
function themeLabel(){tg.setAttribute('aria-label',root.dataset.theme==='light'?UI[lang].dark:UI[lang].light);}
function applyTheme(t){root.dataset.theme=t;pal=PAL[t];tg.setAttribute('aria-checked',t==='light');themeLabel();
if(reduce){try{loop();}catch(e){}document.querySelectorAll('.vis canvas').forEach(c=>c._draw&&c._draw());}}
applyTheme(root.dataset.theme==='light'?'light':'dark');
tg.addEventListener('click',()=>{const t=root.dataset.theme==='light'?'dark':'light';applyTheme(t);try{localStorage.setItem('theme',t);}catch(e){}});

/* ======================================================================
   CONTENU BILINGUE : chaque bloc existe en français (fr) et en anglais (en)
   ====================================================================== */

/* ---------- Bandeau défilant, par familles d'outils ---------- */
const GROUPS={fr:['Données','Dataviz','Machine learning','Deep learning','IA générative','MLOps','Cloud'],
en:['Data','Dataviz','Machine learning','Deep learning','Generative AI','MLOps','Cloud']};
const TOOLS=[['Python','SQL','pandas','NumPy','Polars','DuckDB','Spark'],['Matplotlib','Seaborn','Plotly','Dash','Streamlit','Power BI','Tableau'],
['scikit-learn','XGBoost','LightGBM','CatBoost','Optuna','SHAP'],['PyTorch','MONAI','OpenCV','Hugging Face','Vision Transformer'],
['LLM','RAG','Agents','LangChain','Mistral','Faiss','RAGAS'],['FastAPI','Docker','GitHub Actions','MLflow','Evidently','Airflow','Kubernetes','Terraform'],
['AWS','Azure','Google Cloud','Render']];

/* ---------- Parcours ---------- */
const TL={fr:[
['En cours','Data Scientist / ML Engineer','OpenClassrooms · titre RNCP niveau 7'],
['2022 – 2025','Doctorat en neurosciences','INSERM U1237 PhIND, Caen · tPA et autisme, snRNA-seq'],
['2022','Master neurosciences','Université de Caen Normandie · stages M1 et M2 à l\'INSERM'],
['2017 – 2020','Licence biologie cellulaire et moléculaire','Brest et Université Laval, Québec']],
en:[
['Ongoing','Data Scientist / ML Engineer','OpenClassrooms · French RNCP level 7 degree (Master\'s level)'],
['2022 – 2025','PhD in neuroscience','INSERM U1237 PhIND, Caen · tPA and autism, snRNA-seq'],
['2022','Master\'s in neuroscience','University of Caen Normandy · M1 and M2 internships at INSERM'],
['2017 – 2020','Bachelor\'s in cell and molecular biology','Brest and Université Laval, Quebec']]};

/* ---------- Projets phares ---------- */
const FP={fr:[
{t:'CardioSeg',b:'En cours',d:'Analyse automatisée d\'IRM cardiaques : segmentation du VG, du VD et du myocarde, calcul de biomarqueurs cliniques et classification des diagnostics, avec un agent LLM qui restitue les résultats.',
g:['PyTorch','MONAI','U-Net','scikit-learn','SHAP','Dash','Agent LLM'],k:[['0,951','Dice VG'],['r = 0,970','FE du VG'],['5','diagnostics']],v:'seg',
x:{ctx:'En IRM cardiaque, les volumes des ventricules, la fraction d\'éjection (FE) et la masse du myocarde guident le diagnostic. Leur mesure repose sur un contourage manuel, long et variable d\'un observateur à l\'autre. CardioSeg automatise toute la chaîne sur le jeu public ACDC (150 patients, 5 groupes diagnostiques).',
did:['Prétraitement des volumes NIfTI (rééchantillonnage à 1,25 mm, recadrage en 256 × 256) et validation croisée à 5 plis, stratifiée par patient','U-Net 2D (MONAI) entraîné avec une perte DiceCE, AdamW et la précision mixte sur une RTX 3060','Calcul des biomarqueurs cliniques (volumes, FE, masse, valeurs indexées) et comparaison aux mesures expertes par Bland-Altman','Diagnostic par règles cliniques puis par machine learning, expliqué avec SHAP','Restitution dans une application Dash, avec un agent LLM qui appelle les fonctions du pipeline et n\'invente aucun chiffre'],
flow:['IRM ciné','Prétraitement','U-Net 2D','Biomarqueurs','Diagnostic','Dash + agent LLM'],
stats:[['0,951','Dice VG'],['0,912','Dice VD'],['0,886','Dice myocarde'],['0,970','r de la FE du VG'],['−0,5 pt','biais sur la FE'],['86 %','baseline par règles']],
learn:'Un bon Dice ne garantit pas un bon diagnostic : les erreurs comptent surtout près des seuils cliniques. J\'ai donc évalué chaque étape avec des critères cliniques, et mesuré chaque choix avant de le garder.',links:[]}},
{t:'Assistant RAG culturel',d:'Recommandation d\'événements Open Agenda : indexation Faiss, pipeline LangChain et Mistral, évaluation automatisée, API et conteneurisation.',
g:['LangChain','Mistral','Faiss','FastAPI','Streamlit','Docker'],k:[['k = 3','retriever calibré'],['RAGAS','évaluation']],v:'rag',
x:{ctx:'Puls-Events voulait un assistant capable de recommander des événements culturels en langage naturel. J\'ai construit un POC RAG sur les données publiques Open Agenda, centré sur la Bretagne et les événements de moins d\'un an.',
did:['Collecte via l\'API Opendatasoft, filtrage des catégories culturelles et stockage en JSON pour conserver les champs multi-valués','Découpage des documents, embeddings mistral-embed et index vectoriel Faiss','Chaîne LangChain avec un modèle Mistral ; nombre de documents récupérés (k = 3) choisi par la méthode du coude','Jeu de test questions / réponses annoté et évaluation automatisée','API REST FastAPI, interface Streamlit, tests unitaires et conteneur Docker'],
flow:['Open Agenda','Nettoyage JSON','Embeddings','Index Faiss','LLM Mistral','API + interface'],
stats:[['k = 3','documents récupérés'],['Bretagne','zone couverte'],['< 1 an','fenêtre d\'événements'],['JSON','format conservé']],
learn:'La qualité d\'un RAG se joue avant le LLM : dans le filtrage des données et le réglage du retriever. Sans jeu de test annoté, impossible de savoir si une modification améliore vraiment les réponses.',links:[]}},
{t:'Prédiction agricole',d:'Rendement de 10 cultures dans 119 pays avec XGBoost, recommandation par revenu estimé et assistant LLM à function calling.',
g:['XGBoost','MLflow','FastAPI','CI/CD','Render'],k:[['0,94','R² test'],['1,1 t/ha','MAE'],['25','tests pytest']],v:'bar',
x:{ctx:'Agritech Answers souhaitait aider les agriculteurs à choisir quelles cultures planter. J\'ai construit un système qui prédit le rendement de 10 cultures dans 119 pays, puis recommande les plus intéressantes.',
did:['Reconstruction d\'un jeu propre à partir de 4 sources FAO (16 397 lignes, 1990 – 2013) ; jeu synthétique écarté','Feature engineering (log des pesticides, température au carré) et découpage temporel : entraînement jusqu\'en 2009, test sur 2010 – 2013','XGBoost optimisé par recherche aléatoire, expériences suivies dans MLflow','Recommandation par revenu estimé (rendement prédit × prix saisi par l\'agriculteur) et par rendement relatif','API FastAPI (/predict, /recommend, /chat), 25 tests pytest, CI/CD GitHub Actions vers Docker Hub et Render, application Streamlit','Assistant LLM à appels d\'outils : il interroge l\'API et n\'invente ni prix ni chiffre'],
flow:['Données FAO','Feature engineering','XGBoost','API FastAPI','CI/CD','Streamlit + LLM'],
stats:[['0,94','R² en test temporel'],['1,10 t/ha','MAE'],['2,07 t/ha','RMSE'],['16 397','observations'],['119','pays'],['25','tests pytest']],
learn:'Un découpage temporel donne un score plus honnête qu\'un découpage aléatoire, car il simule de vraies prédictions sur le futur. Et un assistant LLM fiable doit s\'appuyer sur des outils, pas sur sa mémoire.',
links:[['Code sur GitHub','https://github.com/Tcheunzy/Agriculture_recommandation_-_prediction_system']]}}],
en:[
{t:'CardioSeg',b:'Ongoing',d:'Automated cardiac MRI analysis: segmentation of the left ventricle, right ventricle and myocardium, clinical biomarker computation and diagnosis classification, with an LLM agent that explains the results.',
g:['PyTorch','MONAI','U-Net','scikit-learn','SHAP','Dash','LLM agent'],k:[['0.951','LV Dice'],['r = 0.970','LV ejection fraction'],['5','diagnoses']],v:'seg',
x:{ctx:'In cardiac MRI, ventricular volumes, ejection fraction (EF) and myocardial mass drive the diagnosis. Measuring them relies on manual contouring, which is slow and varies between observers. CardioSeg automates the whole chain on the public ACDC dataset (150 patients, 5 diagnostic groups).',
did:['Preprocessing of NIfTI volumes (resampling to 1.25 mm, cropping to 256 × 256) and 5-fold cross-validation, stratified by patient','2D U-Net (MONAI) trained with a DiceCE loss, AdamW and mixed precision on an RTX 3060','Clinical biomarkers (volumes, EF, mass, indexed values) compared with expert measurements using Bland-Altman analysis','Diagnosis with clinical rules, then with machine learning, explained with SHAP','Results delivered in a Dash app, with an LLM agent that calls the pipeline\'s functions and never makes up a number'],
flow:['Cine MRI','Preprocessing','2D U-Net','Biomarkers','Diagnosis','Dash + LLM agent'],
stats:[['0.951','LV Dice'],['0.912','RV Dice'],['0.886','Myocardium Dice'],['0.970','r, LV ejection fraction'],['−0.5 pt','EF bias'],['86%','rule-based baseline']],
learn:'A good Dice score does not guarantee a good diagnosis: errors matter most near clinical thresholds. So I evaluated every step against clinical criteria, and measured every choice before keeping it.',links:[]}},
{t:'Cultural events RAG assistant',d:'Open Agenda event recommendation: Faiss indexing, LangChain and Mistral pipeline, automated evaluation, API and containerisation.',
g:['LangChain','Mistral','Faiss','FastAPI','Streamlit','Docker'],k:[['k = 3','tuned retriever'],['RAGAS','evaluation']],v:'rag',
x:{ctx:'Puls-Events wanted an assistant able to recommend cultural events in natural language. I built a RAG proof of concept on public Open Agenda data, focused on Brittany and on events from the past year onwards.',
did:['Data collection through the Opendatasoft API, filtering of cultural categories and JSON storage to keep multi-valued fields','Document chunking, mistral-embed embeddings and a Faiss vector index','LangChain chain with a Mistral model; number of retrieved documents (k = 3) chosen with the elbow method','Annotated question / answer test set and automated evaluation','FastAPI REST API, Streamlit interface, unit tests and Docker container'],
flow:['Open Agenda','JSON cleaning','Embeddings','Faiss index','Mistral LLM','API + interface'],
stats:[['k = 3','retrieved documents'],['Brittany','area covered'],['< 1 year','event window'],['JSON','format kept']],
learn:'The quality of a RAG system is decided before the LLM: in data filtering and retriever tuning. Without an annotated test set, there is no way to know whether a change really improves the answers.',links:[]}},
{t:'Crop yield prediction',d:'Yield of 10 crops across 119 countries with XGBoost, recommendations by estimated revenue and an LLM assistant with function calling.',
g:['XGBoost','MLflow','FastAPI','CI/CD','Render'],k:[['0.94','test R²'],['1.1 t/ha','MAE'],['25','pytest tests']],v:'bar',
x:{ctx:'Agritech Answers wanted to help farmers decide which crops to grow. I built a system that predicts the yield of 10 crops in 119 countries, then recommends the most promising ones.',
did:['Rebuilt a clean dataset from 4 FAO sources (16,397 rows, 1990 – 2013); synthetic dataset discarded','Feature engineering (log of pesticides, squared temperature) and a time-based split: training up to 2009, testing on 2010 – 2013','XGBoost tuned with random search, experiments tracked in MLflow','Recommendations by estimated revenue (predicted yield × price entered by the farmer) and by relative yield','FastAPI API (/predict, /recommend, /chat), 25 pytest tests, GitHub Actions CI/CD to Docker Hub and Render, Streamlit app','Tool-calling LLM assistant: it queries the API and never makes up a price or a number'],
flow:['FAO data','Feature engineering','XGBoost','FastAPI API','CI/CD','Streamlit + LLM'],
stats:[['0.94','R², time-based test'],['1.10 t/ha','MAE'],['2.07 t/ha','RMSE'],['16,397','observations'],['119','countries'],['25','pytest tests']],
learn:'A time-based split gives a more honest score than a random split, because it simulates real predictions of the future. And a reliable LLM assistant must rely on tools, not on its memory.',
links:[['Code on GitHub','https://github.com/Tcheunzy/Agriculture_recommandation_-_prediction_system']]}}]};

/* ---------- Autres projets ---------- */
const OL={fr:[
{t:'Classification d\'IRM de glioblastomes',s:'Semi-supervisé · ResNet50, PCA, K-Means · rappel 0,92',
x:{ctx:'Mission simulée pour une entreprise d\'e-santé : classer des IRM cérébrales en normales ou tumorales alors que seules 100 images sur environ 1 500 sont étiquetées. L\'enjeu : savoir si l\'apprentissage semi-supervisé permet d\'exploiter les images non étiquetées.',
did:['Nettoyage du jeu d\'images et exclusion des images présentant un artefact','Extraction d\'embeddings (2 048 dimensions) avec un ResNet50 pré-entraîné et gelé','Réduction PCA (50 composantes) et clustering K-Means pour attribuer des labels faibles, filtrés par confiance','Comparaison en validation croisée stratifiée à 5 plis : supervisé seul contre semi-supervisé','Recommandations pour passer à 4 millions d\'images avec un budget de 5 000 €'],
flow:['IRM','ResNet50 gelé','PCA','K-Means','Labels faibles','Classifieur'],
stats:[['1 144','images pseudo-étiquetées'],['0,92','rappel, supervisé'],['0,88','rappel, semi-supervisé'],['5 plis','validation croisée']],
learn:'Le semi-supervisé n\'a pas battu le supervisé ici, et c\'est un vrai résultat : l\'hétérogénéité des séquences IRM limitait la qualité des pseudo-labels. Savoir le montrer et l\'expliquer compte autant qu\'un bon score.'}},
{t:'Évaluation d\'un LLM',s:'Audit d\'un prototype RAG · RAGAS et métriques maison',
x:{ctx:'SportSee disposait d\'un prototype d\'assistant RAG sur le basket NBA. Ma mission : mesurer objectivement la qualité de ses réponses avant d\'aller plus loin.',
did:['Audit du prototype (Mistral, Faiss) et identification de ses points faibles','Script d\'évaluation automatisée avec RAGAS, complété par des métriques maison','Choix du modèle de génération en tenant compte des limites de débit de l\'API','Environnement reproductible avec uv'],
flow:['Questions test','Prototype RAG','Réponses','RAGAS','Métriques maison','Recommandations'],
learn:'Évaluer un LLM demande des métriques adaptées à la tâche : un score générique ne suffit pas à juger si une réponse est fidèle et utile.'}},
{t:'Scoring crédit en production',s:'MLflow, CI/CD GitHub Actions, monitoring du data drift (Evidently)',
x:{ctx:'Mettre en production un modèle de scoring de crédit, et surtout pouvoir le surveiller une fois déployé : un modèle fiable hier peut se dégrader quand le profil des clients change.',
did:['Suivi des expériences, des paramètres et des modèles dans MLflow','Exposition du modèle par une API de prédiction','Pipeline CI/CD GitHub Actions : tests puis déploiement','Monitoring en production et détection du data drift avec Evidently'],
flow:['Entraînement','Suivi MLflow','API','CI/CD','Production','Monitoring Evidently'],
learn:'Le déploiement n\'est pas la fin du projet : sans monitoring, on ne sait pas quand un modèle cesse d\'être fiable.'}},
{t:'Prédiction de consommation énergétique',s:'API FastAPI, Docker, déploiement Render',
x:{ctx:'Industrialiser un modèle de prédiction de consommation énergétique pour qu\'il soit utilisable par d\'autres applications.',
did:['API de prédiction avec FastAPI','Conteneurisation avec Docker','Intégration et déploiement continus vers Render'],
flow:['Modèle','API FastAPI','Docker','CI/CD','Render'],
learn:'Un modèle n\'a de valeur que s\'il est accessible : l\'API et le conteneur rendent le travail réutilisable et reproductible.'}},
{t:'Risque de démission',s:'Modèle explicable avec SHAP global et local pour les RH',
x:{ctx:'Aider une équipe RH à comprendre les facteurs de démission des salariés, pas seulement à les prédire.',
did:['Préparation des données RH et modèle de classification','Explicabilité SHAP globale : les facteurs qui pèsent le plus sur les démissions','Explicabilité SHAP locale : l\'explication pour un salarié donné','Restitution des résultats à un public non technique'],
flow:['Données RH','Classification','SHAP global','SHAP local','Restitution RH'],
learn:'Pour un public métier, l\'explication compte autant que la prédiction : un modèle qu\'on ne comprend pas n\'est pas utilisé.'}},
{t:'Kaggle',s:'House Prices, RSNA Knee Abnormality, Titanic',
x:{ctx:'Des compétitions pour m\'entraîner sur des problèmes variés, en dehors de la formation, et me comparer à d\'autres approches.',
did:['House Prices : régression avancée sur données tabulaires','RSNA Knee Abnormality : détection d\'anomalies du genou en imagerie médicale','Titanic : classification, feature engineering et validation'],
learn:'Se confronter aux solutions publiées par d\'autres participants accélère l\'apprentissage.'}}],
en:[
{t:'Glioblastoma MRI classification',s:'Semi-supervised · ResNet50, PCA, K-Means · recall 0.92',
x:{ctx:'Simulated assignment for a digital health company: classify brain MRI scans as normal or tumorous when only 100 of about 1,500 images are labelled. The question: can semi-supervised learning make use of the unlabelled images?',
did:['Cleaned the image set and excluded images with artefacts','Extracted embeddings (2,048 dimensions) with a frozen, pretrained ResNet50','PCA reduction (50 components) and K-Means clustering to assign weak labels, filtered by confidence','Compared supervised-only and semi-supervised learning with stratified 5-fold cross-validation','Recommendations for scaling to 4 million images on a €5,000 budget'],
flow:['MRI','Frozen ResNet50','PCA','K-Means','Weak labels','Classifier'],
stats:[['1,144','pseudo-labelled images'],['0.92','recall, supervised'],['0.88','recall, semi-supervised'],['5 folds','cross-validation']],
learn:'Semi-supervised learning did not beat the supervised model here, and that is a real result: heterogeneous MRI sequences limited the quality of the pseudo-labels. Being able to show and explain it matters as much as a good score.'}},
{t:'LLM evaluation',s:'Audit of a RAG prototype · RAGAS and custom metrics',
x:{ctx:'SportSee had a prototype RAG assistant about NBA basketball. My task: objectively measure the quality of its answers before going further.',
did:['Audited the prototype (Mistral, Faiss) and identified its weak points','Automated evaluation script with RAGAS, complemented by custom metrics','Chose the generation model with the API\'s rate limits in mind','Reproducible environment with uv'],
flow:['Test questions','RAG prototype','Answers','RAGAS','Custom metrics','Recommendations'],
learn:'Evaluating an LLM requires metrics suited to the task: a generic score is not enough to judge whether an answer is faithful and useful.'}},
{t:'Credit scoring in production',s:'MLflow, GitHub Actions CI/CD, data drift monitoring (Evidently)',
x:{ctx:'Put a credit scoring model into production, and above all be able to monitor it once deployed: a model that was reliable yesterday can degrade when the customer profile changes.',
did:['Tracked experiments, parameters and models in MLflow','Served the model through a prediction API','GitHub Actions CI/CD pipeline: tests, then deployment','Production monitoring and data drift detection with Evidently'],
flow:['Training','MLflow tracking','API','CI/CD','Production','Evidently monitoring'],
learn:'Deployment is not the end of the project: without monitoring, you cannot tell when a model stops being reliable.'}},
{t:'Energy consumption prediction',s:'FastAPI API, Docker, deployment on Render',
x:{ctx:'Industrialise an energy consumption prediction model so that other applications can use it.',
did:['Prediction API with FastAPI','Containerisation with Docker','Continuous integration and deployment to Render'],
flow:['Model','FastAPI API','Docker','CI/CD','Render'],
learn:'A model only has value if it is accessible: the API and the container make the work reusable and reproducible.'}},
{t:'Employee attrition risk',s:'Explainable model with global and local SHAP for HR',
x:{ctx:'Help an HR team understand what drives employees to resign, not just predict it.',
did:['HR data preparation and a classification model','Global SHAP explanations: the factors that weigh most on resignations','Local SHAP explanations: the reasons for one given employee','Presented the results to a non-technical audience'],
flow:['HR data','Classification','Global SHAP','Local SHAP','HR presentation'],
learn:'For a business audience, the explanation matters as much as the prediction: a model nobody understands does not get used.'}},
{t:'Kaggle',s:'House Prices, RSNA Knee Abnormality, Titanic',
x:{ctx:'Competitions to practise on varied problems outside my programme, and to compare my work with other approaches.',
did:['House Prices: advanced regression on tabular data','RSNA Knee Abnormality: detecting knee abnormalities in medical imaging','Titanic: classification, feature engineering and validation'],
learn:'Studying the solutions published by other participants speeds up learning.'}}]};

/* ---------- Boîte à outils ---------- */
const SK={fr:[
['Données & statistiques','Python, SQL, PostgreSQL, MongoDB, pandas, NumPy, Polars, PyArrow, DuckDB, SQLAlchemy, SciPy, statsmodels, R, tests statistiques, plans d\'expérience'],
['Dataviz & interfaces','Matplotlib, Seaborn, Plotly, missingno, Dash, Streamlit, Gradio, data storytelling'],
['Machine learning','scikit-learn, XGBoost, LightGBM, CatBoost, imbalanced-learn, Optuna, régression, arbres et forêts, SVM, KNN, clustering, PCA, validation croisée, validation temporelle'],
['Deep learning & vision','PyTorch, torchvision, MONAI, OpenCV, nibabel, CNN, U-Net, ResNet, Vision Transformer, transfer learning, segmentation, précision mixte'],
['IA générative','LLM, RAG, agents, function calling, LangChain, Mistral, API compatibles OpenAI, Hugging Face Transformers, embeddings, Faiss, reranking, prompt engineering, RAGAS'],
['MLOps','MLflow, FastAPI, Flask, Pydantic, pytest, Docker, Docker Compose, GitHub Actions, CI/CD, Evidently, Grafana, uv, Git'],
['Cloud & déploiement','Render, Docker Hub, Hugging Face Spaces, Terraform, AWS, Azure'],
['Santé & recherche','Imagerie médicale (IRM), NIfTI, explicabilité (SHAP), transcriptomique single-nuclei, statistiques biomédicales, rédaction scientifique']],
en:[
['Data & statistics','Python, SQL, PostgreSQL, MongoDB, pandas, NumPy, Polars, PyArrow, DuckDB, SQLAlchemy, SciPy, statsmodels, R, statistical testing, experimental design'],
['Dataviz & interfaces','Matplotlib, Seaborn, Plotly, missingno, Dash, Streamlit, Gradio, data storytelling'],
['Machine learning','scikit-learn, XGBoost, LightGBM, CatBoost, imbalanced-learn, Optuna, regression, trees and forests, SVM, KNN, clustering, PCA, cross-validation, time-based validation'],
['Deep learning & vision','PyTorch, torchvision, MONAI, OpenCV, nibabel, CNN, U-Net, ResNet, Vision Transformer, transfer learning, segmentation, mixed precision'],
['Generative AI','LLM, RAG, agents, function calling, LangChain, Mistral, OpenAI-compatible APIs, Hugging Face Transformers, embeddings, Faiss, reranking, prompt engineering, RAGAS'],
['MLOps','MLflow, FastAPI, Flask, Pydantic, pytest, Docker, Docker Compose, GitHub Actions, CI/CD, Evidently, Grafana, uv, Git'],
['Cloud & deployment','Render, Docker Hub, Hugging Face Spaces, Terraform, AWS, Azure'],
['Health & research','Medical imaging (MRI), NIfTI, explainability (SHAP), single-nucleus transcriptomics, biomedical statistics, scientific writing']]};

/* ---------- Publications (titres et auteurs identiques, seules les mentions changent) ---------- */
const PUBS=[
{t:'Neutrophil-Mimetic MRI Enables Ultra-Early Detection of Vascular Inflammation After Stroke',u:'https://www.researchgate.net/publication/406471149_Neutrophil-Mimetic_MRI_Enables_Ultra-Early_Detection_of_Vascular_Inflammation_After_Stroke',
a:'Morvan MI, Levard D, Lemarchand E, Boublay A, Helaine C, Malherbe J, Naveau M, Goux D, Khalin I, Talukdar A, Pelleter C, Jacqmarcq C, Baudron E, Bardou I, Martinez de Lizarrondo S, Gauberti M, Vivien D, Fournier AP',m:{fr:'Advanced Healthcare Materials · 2026',en:'Advanced Healthcare Materials · 2026'},ok:1},
{t:'Tissue-Type Plasminogen Activator Deletion Leads to Neurodevelopmental Alteration and Autism Spectrum Disorder',
a:'Cheun Pelleter, Romain Goy, Jerome Becker, Julie Le Merrer, Marie-Lou Fleury, Elsa Pouettre, Luce Dauphinot, Marion Morvan, Véronique Agin, Denis Vivien, Richard Macrez, Stéphane Allouche, Benoit Roussel',m:{fr:'Premier auteur · soumission en cours',en:'First author · submission in progress'}},
{t:'Disruption of tPA–GluN1 Interaction Induces Autism-like Behavioral Phenotypes in Mice',
a:'Cheun Pelleter, Romain Goy, Jerome Becker, Julie Le Merrer, Marie-Lou Fleury, Luce Dauphinot, Marion Morvan, Véronique Agin, Denis Vivien, Stéphane Allouche, Benoit Roussel',m:{fr:'Premier auteur · soumission en cours',en:'First author · submission in progress'}},
{t:'NMDA Receptor Triggers Neuronal Autophagy and Prevents IGF-1 Receptor-Mediated Neuroprotection',
a:'Hortense Triniac*, Mélissa Jauquet*, Cheun Pelleter, Charlotte Lechevallier, Evalena Thore, Eloïse Lemarchand, Richard Macrez, Denis Vivien, Benoit D. Roussel',m:{fr:'Co-auteur · soumission en cours',en:'Co-author · submission in progress'}}];

/* ======================================================================
   AFFICHAGE
   ====================================================================== */
function detail(x){const u=UI[lang];
const flow=x.flow?`<div class="flow" aria-label="Pipeline">${x.flow.map((s,i)=>`<span class="fx">${i?'<u aria-hidden="true">→</u>':''}<b><i>${String(i+1).padStart(2,'0')}</i>${s}</b></span>`).join('')}</div>`:'';
const stats=x.stats?`<h4>${u.stats}</h4><div class="stx">${x.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>`:'';
const links=x.links&&x.links.length?`<div class="lk">${x.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join('')}</div>`:'';
return `<div class="more"><div><div class="dt">${flow}
<div><h4>${u.ctx}</h4><p>${x.ctx}</p><h4>${u.did}</h4><ol class="steps">${x.did.map(d=>`<li>${d}</li>`).join('')}</ol></div>
<div>${stats}<h4>${u.learn}</h4><p class="lr">${x.learn}</p>${links}</div>
</div></div></div>`;}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

function renderAll(){const u=UI[lang];
const mqHtml=GROUPS[lang].map((g,i)=>`<span class="g">${g}</span>`+TOOLS[i].map(t=>`<span class="i">${t}</span>`).join('')).join('');
document.getElementById('mq').innerHTML=mqHtml+`<span aria-hidden="true" style="display:contents">${mqHtml}</span>`;
document.getElementById('tl').innerHTML=TL[lang].map(r=>`<li><small>${r[0]}</small><div><b>${r[1]}</b><em>${r[2]}</em></div></li>`).join('');
document.getElementById('fp').innerHTML=FP[lang].map(p=>`<article class="cd rv${rendered?' in':''}" data-x><div class="vis"><canvas data-v="${p.v}"></canvas>${p.b?`<span class="badge">${p.b}</span>`:''}<button class="go" type="button" aria-expanded="false" aria-label="${u.show} ${p.t}">→</button></div><div class="tx"><h3>${p.t}</h3><p>${p.d}</p><div class="tags">${p.g.map(x=>`<span>${x}</span>`).join('')}</div><div class="kp">${p.k.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></div>${detail(p.x)}</article>`).join('');
document.getElementById('ol').innerHTML=OL[lang].map(r=>`<div class="or" data-x><div class="orh"><h3>${r.t}</h3><p>${r.s}</p><button class="ob" type="button" aria-expanded="false" aria-label="${u.show} ${r.t}">→</button></div>${detail(r.x)}</div>`).join('');
document.getElementById('sk').innerHTML=SK[lang].map(s=>`<div class="sb rv${rendered?' in':''}"><h3>${s[0]}</h3><div class="tags">${s[1].split(', ').map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('');
const me=a=>a.replace(/Cheun Pelleter|Pelleter C/,m=>`<strong class="me">${m}</strong>`);
document.getElementById('pubs').innerHTML=PUBS.map((p,i)=>`<div class="pi"${i===PUBS.length-1?' style="border-bottom:1px solid var(--line)"':''}><b>${p.u?`<a href="${p.u}" target="_blank" rel="noopener">${p.t} ↗</a>`:p.t}</b><p>${me(p.a)}</p><span${p.ok?' class="ok"':''}>${p.m[lang]}</span></div>`).join('');
document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));rendered=true;bindProjects();}

/* ---------- Textes fixes du HTML ---------- */
const i18nEls=[...document.querySelectorAll('[data-i18n]')];
i18nEls.forEach(el=>el._fr=el.innerHTML);
const lg=document.getElementById('lg');
function applyLang(l,first){lang=l;root.lang=l;
i18nEls.forEach(el=>{el.innerHTML=l==='en'?(EN[el.dataset.i18n]??el._fr):el._fr;if(el.dataset.t!==undefined)el.dataset.t=el.textContent;});
document.title=UI[l].title;document.getElementById('md').content=UI[l].desc;
lg.setAttribute('aria-checked',l==='en');lg.setAttribute('aria-label',UI[l].toLang);themeLabel();
if(fs.textContent)fs.textContent='';
if(!first)renderAll();}
lg.addEventListener('click',()=>{const l=lang==='en'?'fr':'en';applyLang(l);try{localStorage.setItem('lang',l);}catch(e){}});

/* ---------- Interactions ---------- */
const nav=document.getElementById('nav');
addEventListener('scroll',()=>nav.classList.toggle('sc',scrollY>40),{passive:true});

document.querySelectorAll('.btn').forEach(b=>{if(reduce)return;
b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`;});
b.addEventListener('pointerleave',()=>b.style.transform='');});

function setOpen(el,on){el.classList.toggle('open',on);const b=el.querySelector('.go,.ob');
if(b){const u=UI[lang],name=el.querySelector('h3').textContent;b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',`${on?u.hide:u.show} ${name}`);}if(on)el.style.transform='';}
function bindProjects(){
document.querySelectorAll('.cd').forEach(c=>{
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');if(!reduce&&!c.classList.contains('open'))c.style.transform=`perspective(1000px) rotateX(${(y/r.height-.5)*-4}deg) rotateY(${(x/r.width-.5)*4}deg)`;});
c.addEventListener('pointerleave',()=>c.style.transform='');});
document.querySelectorAll('[data-x]').forEach(el=>el.addEventListener('click',e=>{
if(e.target.closest('.lk a'))return;
if(String(getSelection())&&!e.target.closest('button'))return;
const on=!el.classList.contains('open');
document.querySelectorAll('[data-x].open').forEach(o=>{if(o!==el)setOpen(o,false);});
setOpen(el,on);
if(on)setTimeout(()=>el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'}),reduce?0:420);}));
document.querySelectorAll('.vis canvas').forEach(art);}

/* ---------- Formulaire de contact ---------- */
const mailbtn=document.getElementById('mailbtn'),mailbox=document.getElementById('mailbox'),mf=document.getElementById('mf'),fs=document.getElementById('fs');
function toggleMail(force){const on=force??!mailbox.classList.contains('open');mailbox.classList.toggle('open',on);mailbtn.setAttribute('aria-expanded',on);if(on)setTimeout(()=>mf.querySelector('input').focus({preventScroll:true}),reduce?0:350);}
mailbtn.addEventListener('click',()=>toggleMail());
document.getElementById('cta').addEventListener('click',e=>{e.preventDefault();toggleMail(true);mailbox.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});});
mf.addEventListener('submit',async e=>{e.preventDefault();const u=UI[lang];
const d=Object.fromEntries(new FormData(mf));
if(!d.name.trim()||!d.message.trim()||!/^\S+@\S+\.\S+$/.test(d.email)){fs.className='err';fs.textContent=u.fErr;return;}
const btn=mf.querySelector('button[type=submit]');btn.disabled=true;fs.className='';fs.textContent=u.fSending;
try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
body:JSON.stringify({name:d.name,email:d.email,_subject:`[Portfolio] ${d.subject||u.fSubj}`,message:d.message,_template:'table',_captcha:'false'})});
if(!r.ok)throw 0;fs.className='ok';fs.textContent=u.fOk;mf.reset();}
catch{fs.className='err';fs.innerHTML=`${u.fFail} <a href="mailto:${MAIL}?subject=${encodeURIComponent(d.subject||'')}&body=${encodeURIComponent(d.message)}" style="text-decoration:underline">${u.fMail}</a> ${u.fAlt}`;}
finally{btn.disabled=false;}});

applyLang(lang,true);

/* ---------- Réseau de neurones du header (inchangé) ---------- */
const cv=document.getElementById('net'),cx=cv.getContext('2d');
let W,H,N=[],E=[],P=[],m={x:-999,y:-999,on:false},dpr=Math.min(devicePixelRatio||1,2);
function build(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
const n=Math.round(Math.min(90,W*H/14000));N=[];
for(let i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.15,vy:(Math.random()-.5)*.15,a:0,ref:0,r:1.6+Math.random()*2});
E=[];N.forEach((a,i)=>{N.map((b,j)=>[j,(a.x-b.x)**2+(a.y-b.y)**2]).filter(q=>q[0]!==i).sort((p,q)=>p[1]-q[1]).slice(0,3).forEach(q=>{if(!E.some(e=>e.a===q[0]&&e.b===i))E.push({a:i,b:q[0],w:(Math.random()-.5)*.5});});});P=[];}
build();
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,200);});
function fire(i){const n=N[i];if(n.ref>0)return;n.a=1;n.ref=50;
E.forEach((e,k)=>{if(e.a===i&&Math.random()<.55)P.push({k,d:1,t:0});else if(e.b===i&&Math.random()<.55)P.push({k,d:-1,t:0});});}
const hero=document.querySelector('.hero');
hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;m.on=true;});
hero.addEventListener('pointerleave',()=>{m.on=false;m.x=m.y=-999;});
hero.addEventListener('click',e=>{if(e.target.closest('a'))return;let b=0,bd=1e9;N.forEach((n,i)=>{const d=(n.x-m.x)**2+(n.y-m.y)**2;if(d<bd){bd=d;b=i;}});N[b].ref=0;fire(b);});
function ctrl(e){const A=N[e.a],B=N[e.b];return[(A.x+B.x)/2-(B.y-A.y)*e.w,(A.y+B.y)/2+(B.x-A.x)*e.w];}
let tk=0;
function loop(){tk++;cx.clearRect(0,0,W,H);
N.forEach(n=>{n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;
if(m.on){const dx=n.x-m.x,dy=n.y-m.y,d=Math.hypot(dx,dy);if(d<140){n.x+=dx/d*.6;n.y+=dy/d*.6;}}
n.a*=.95;if(n.ref>0)n.ref--;});
if(tk%55===0)fire(Math.floor(Math.random()*N.length));
cx.lineWidth=1;cx.strokeStyle=pal.edge;
E.forEach(e=>{const A=N[e.a],B=N[e.b],C=ctrl(e);cx.beginPath();cx.moveTo(A.x,A.y);cx.quadraticCurveTo(C[0],C[1],B.x,B.y);cx.stroke();});
if(m.on){N.forEach((n,i)=>{const d=Math.hypot(n.x-m.x,n.y-m.y);if(d<200){cx.strokeStyle=`rgba(${pal.ac},${(1-d/200)*.6})`;cx.beginPath();cx.moveTo(m.x,m.y);cx.lineTo(n.x,n.y);cx.stroke();if(d<90&&Math.random()<.02)fire(i);}});
cx.fillStyle=`rgba(${pal.ac},.9)`;cx.beginPath();cx.arc(m.x,m.y,4,0,7);cx.fill();}
P=P.filter(p=>{p.t+=.014;const e=E[p.k],A=p.d>0?N[e.a]:N[e.b],B=p.d>0?N[e.b]:N[e.a],C=ctrl(e);
if(p.t>=1){fire(p.d>0?e.b:e.a);return false;}
for(let s=0;s<6;s++){const t=Math.max(0,p.t-s*.022),u=1-t;cx.globalAlpha=(1-s/6)*.9;cx.fillStyle=pal.fire;cx.beginPath();cx.arc(u*u*A.x+2*u*t*C[0]+t*t*B.x,u*u*A.y+2*u*t*C[1]+t*t*B.y,2.4-s*.3,0,7);cx.fill();}
cx.globalAlpha=1;return P.length<260;});
N.forEach(n=>{if(n.a>.05){cx.globalAlpha=n.a*.3;cx.fillStyle=pal.fire;cx.beginPath();cx.arc(n.x,n.y,n.r+12*n.a,0,7);cx.fill();}
cx.globalAlpha=1;cx.fillStyle=n.a>.3?pal.fire:pal.dot;cx.beginPath();cx.arc(n.x,n.y,n.r,0,7);cx.fill();});
if(!reduce)requestAnimationFrame(loop);}
loop();

/* ---------- Visuels animés des cartes (s'adaptent à la largeur de la carte) ---------- */
function art(c){const g=c.getContext('2d'),v=c.dataset.v;let w=0,h=0,t=0;
function fit(){const nw=c.clientWidth,nh=c.clientHeight;if(nw!==w||nh!==h){w=nw;h=nh;c.width=w*dpr;c.height=h*dpr;g.setTransform(dpr,0,0,dpr,0,0);}}
function draw(){if(!c.isConnected)return;fit();t+=.016;g.clearRect(0,0,w,h);
if(v==='seg'){const X=w*.62,Y=h/2,R=Math.min(w,h)*.3,pu=1+Math.sin(t*2.4)*.04;
for(let i=0;i<6;i++){g.strokeStyle=`rgba(${pal.ring},${.04+i*.01})`;g.beginPath();g.arc(X,Y,R*(1.7+i*.12),0,7);g.stroke();}
g.fillStyle=`rgba(${pal.fr},.55)`;g.beginPath();g.arc(X-R*1.05,Y,R*.95*pu,0,7);g.fill();
g.fillStyle=`rgba(${pal.ac},.65)`;g.beginPath();g.arc(X,Y,R*pu,0,7);g.fill();
g.fillStyle=`rgba(${pal.vg},.85)`;g.beginPath();g.arc(X,Y,R*.62*pu,0,7);g.fill();
const sy=(t*60)%(h+40)-20;g.strokeStyle=`rgba(${pal.fr},.8)`;g.beginPath();g.moveTo(0,sy);g.lineTo(w,sy);g.stroke();
g.font='13px Inter';(lang==='en'?[['LV',pal.vg],['Myocardium',pal.ac],['RV',pal.fr]]:[['VG',pal.vg],['Myocarde',pal.ac],['VD',pal.fr]]).forEach((l,i)=>{g.fillStyle=`rgb(${l[1]})`;g.fillRect(28,h-94+i*26,10,10);g.fillStyle=pal.txt;g.fillText(l[0],46,h-84+i*26);});}
if(v==='rag'){for(let i=0;i<60;i++){const a=i*2.4+t*.15,r=(i%10)*12+20,x=w/2+Math.cos(a)*r*1.6,y=h/2+Math.sin(a)*r*.8,near=i%7===0;
g.fillStyle=near?pal.fire:pal.soft;g.beginPath();g.arc(x,y,near?4:2.5,0,7);g.fill();
if(near){g.strokeStyle=`rgba(${pal.fr},.35)`;g.beginPath();g.moveTo(w/2,h/2);g.lineTo(x,y);g.stroke();}}
g.fillStyle=`rgb(${pal.ac})`;g.beginPath();g.arc(w/2,h/2,7+Math.sin(t*3),0,7);g.fill();}
if(v==='bar'){const n=14,bw=(w-60)/n;for(let i=0;i<n;i++){const hh=(h-70)*(.25+.6*Math.abs(Math.sin(i*.7+1)))*(.85+.15*Math.sin(t*2+i*.5));
g.fillStyle=i===9?pal.fire:`rgba(${pal.ac},.45)`;g.fillRect(30+i*bw+3,h-30-hh,bw-6,hh);}
g.strokeStyle=pal.axis;g.beginPath();g.moveTo(24,h-30);g.lineTo(w-24,h-30);g.stroke();}
if(!reduce)requestAnimationFrame(draw);}
c._draw=draw;draw();
if(reduce&&'ResizeObserver'in window)new ResizeObserver(draw).observe(c);}
/* ---------- Premier affichage ---------- */
renderAll();

