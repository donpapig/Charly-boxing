(() => {
  const WA_NUMBER = '212622733376';

  // Graceful fallback if an image fails to load
  const PLACEHOLDER = 'assets/placeholder.svg';
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) {
        img.closest('figure, .world-card, .hero-3d-card, .crest-3d-disc')?.style.setProperty('display', 'none');
        return;
      }
      img.dataset.fallbackApplied = '1';
      img.src = PLACEHOLDER;
      img.style.opacity = '0.35';
    });
  });

  // Ensure videos attempt autoplay cleanly when muted and handle fallback gracefully
  document.querySelectorAll('video').forEach((video) => {
    const playPromise = video.play?.();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  });

  const curtain = document.getElementById('intro-curtain');
  const enterBtn = document.getElementById('enter-btn');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('site-nav');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function liftCurtain() {
    if (!curtain || curtain.classList.contains('is-hidden')) return;
    curtain.classList.add('is-hidden');
    document.body.classList.remove('intro-locked');
    try { sessionStorage.setItem('cb_intro_seen', '1'); } catch {}
  }

  if (curtain) {
    let seen = false;
    try { seen = sessionStorage.getItem('cb_intro_seen') === '1'; } catch {}
    if (seen) {
      curtain.classList.add('is-hidden');
      document.body.classList.remove('intro-locked');
    } else {
      if (enterBtn) enterBtn.addEventListener('click', liftCurtain);
      setTimeout(liftCurtain, 5000);
    }
  } else {
    document.body.classList.remove('intro-locked');
  }

  // Mobile navigation drawer
  if (burger && nav) {
    const setNavOpen = (open) => {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      if (!curtain || curtain.classList.contains('is-hidden')) {
        document.body.style.overflow = open ? 'hidden' : '';
      }
    };
    burger.addEventListener('click', () => {
      setNavOpen(!nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setNavOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setNavOpen(false);
    });
  }

  // Mobile sticky dock visibility on scroll
  const mobileDock = document.getElementById('mobile-dock');
  if (mobileDock) {
    const updateDock = () => {
      const show = window.scrollY > 240;
      mobileDock.classList.toggle('is-visible', show);
    };
    window.addEventListener('scroll', updateDock, { passive: true });
    updateDock();
  }

  // Scroll reveal observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const i18n = {
    fr: {
      introKicker: 'MARRAKECH · ROUND 01',
      introBtn: 'Entrer',
      navHome: 'Accueil',
      navAdults: 'Adultes',
      navKids: 'Enfants',
      navBooking: 'Tarifs & Réserver',
      navFaq: 'Q&A',
      navReserve: 'Book Now',
      heroEyebrow: 'CHARLY MATHIEU · ATHLÈTE & COACH PROFESSIONNEL',
      heroTitle: 'L’art du ring,<br><em>à Marrakech.</em>',
      heroSub: 'Coach professionnel de Boxe & Fitness Coach personnel. Renforcement musculaire, prise de masse et perte de poids — en privé, à domicile ou en salle.',
      heroCta1: 'Découvrir le coaching',
      heroCta2: 'Book Now — Dès 350 DH',
      pill1: '<strong>01</strong> À domicile & en salle',
      pill2: '<strong>02</strong> Adultes & Enfants',
      pill3: '<strong>03</strong> Matériel Inclus',
      tr1Title: '100% Sur-Mesure',
      tr1Sub: 'Programme adapté à votre niveau et vos objectifs',
      tr2Title: 'À domicile ou en salle',
      tr2Sub: 'Palmeraie, Guéliz, Hivernage, Amelkis & Ourika',
      tr3Title: 'Adultes & Jeunes',
      tr3Sub: 'Coaching privé 1-on-1, duo et académie 6–17 ans',
      tr4Title: 'Réponse Rapide',
      tr4Sub: 'Réservation directe WhatsApp · Coaching FR & EN',
      coachEyebrow: 'L’ATHLÈTE & L’EMBLÈME',
      coachTitle: 'Qui est <em>Charly Mathieu ?</em>',
      coachLead: 'Plus qu’un entraîneur : un athlète complet qui transmet la précision du noble art, la discipline physique et la confiance mentale.',
      capC1: 'Charly Mathieu — Coaching privé à domicile à Marrakech',
      coachBio: 'Charly Mathieu Boxing Coach Marrakech est votre spécialiste du coaching sportif privé et du coaching à domicile à Marrakech, Maroc. Profitez de séances personnalisées de boxe, fitness, remise en forme, renforcement musculaire, perte de poids, préparation physique, cardio, endurance, mobilité, gainage et entraînement fonctionnel — à domicile ou dans des salles partenaires. Programmes sur mesure pour femmes, hommes, enfants, débutants, sportifs confirmés et touristes.',
      cp1Title: 'Technique Pro',
      cp1Desc: 'Garde, déplacements, esquives et travail aux pattes d’ours.',
      cp2Title: 'Coaching à domicile',
      cp2Desc: 'Charly se déplace avec tout le matériel chez vous.',
      cp3Title: 'Suivi Résultats',
      cp3Desc: 'Perte de poids, prise de masse et mental d’acier.',
      capC2: 'Préparation physique & sac lourd',
      q1: '« La boxe n’est pas seulement un combat sur le ring. C’est la maîtrise de soi, la rigueur et le dépassement de chaque limite. »',
      discEyebrow: 'EXPERTISE',
      discTitle: 'Quatre piliers <em>d’entraînement</em>',
      discLead: 'Des séances 100% personnalisées, adaptées à votre niveau et à vos objectifs.',
      d1Title: 'Boxe Professionnelle',
      d1Desc: 'Technique pure, jeu de jambes, pattes d’ours, défense et sparring encadré.',
      d1Tag1: 'Pattes d’ours',
      d1Tag2: 'Sparring',
      d2Title: 'Renforcement Musculaire',
      d2Desc: 'Puissance fonctionnelle, gainage athlétique et explosivité.',
      d2Tag1: 'Gainage',
      d2Tag2: 'Explosivité',
      d3Title: 'Prise de Masse',
      d3Desc: 'Hypertrophie ciblée, intensité progressive et suivi structuré.',
      d3Tag1: 'Hypertrophie',
      d3Tag2: 'Force',
      d4Title: 'Perte de Poids',
      d4Desc: 'Boxe métabolique haute intensité pour transformer durablement votre silhouette.',
      d4Tag1: 'Cardio Boxe',
      d4Tag2: 'HIIT',
      procEyebrow: 'MÉTHODE',
      procTitle: 'Comment démarre <em>votre coaching ?</em>',
      procLead: 'Un processus simple en trois étapes pour démarrer dès cette semaine à Marrakech.',
      st1Title: 'Diagnostic WhatsApp',
      st1Desc: 'Partagez votre objectif, votre niveau et votre préférence (à domicile ou en salle) en 30 secondes.',
      st2Title: 'Première Séance Sur-Mesure',
      st2Desc: 'Charly prépare gants, bandes et exercices adaptés à votre rythme pour un premier round efficace.',
      st3Title: 'Progression Round après Round',
      st3Desc: 'Suivi continu, intensité ajustée et résultats visibles sur votre technique, votre énergie et votre physique.',
      worldsEyebrow: 'DEUX UNIVERS',
      worldsTitle: 'Choisissez votre <em>parcours</em>',
      worldsLead: 'Explorez les séances sur le ring et à domicile avec nos clients adultes, ou découvrez l’académie dédiée aux enfants.',
      w1Tag: '01 · ADULTES · À DOMICILE',
      w1Title: 'Coaching Adultes',
      w1Desc: 'Boxe, sparring, prise de masse et perte de poids — voir les vidéos et la galerie.',
      w1Cta: 'Explorer l’univers Adultes →',
      w2Tag: '02 · JEUNESSE & DISCIPLINE',
      w2Title: 'Académie Enfants',
      w2Desc: 'Confiance en soi, respect, coordination et énergie canalisée dès le plus jeune âge.',
      w2Cta: 'Découvrir l’Académie Enfants →',
      vidEyebrow: 'EN MOUVEMENT',
      vidTitle: 'L’intensité <em>en direct</em>',
      vidDesc: 'Un aperçu réel d’une séance à Marrakech. Découvrez l’énergie, le rythme et la précision du coaching.',
      vidTab1: 'Round 01 · Intensité',
      vidTab2: 'Round 02 · Technique',
      vidLabel: 'Séance privée à Marrakech',
      vidUnmute: 'Activer le son',
      vidMute: 'Couper le son',
      vidCta1: 'Voir toutes les vidéos & photos',
      vidCta2: 'Book Now',
      revEyebrow: 'AVIS GOOGLE',
      revTitle: 'Ils s’entraînent <em>avec Charly</em>',
      revBadge: 'Avis Google · Marrakech',
      revLead: 'Résidents à Marrakech, visiteurs de passage, débutants et sportifs confirmés partagent leurs résultats avec Charly Mathieu.',
      rv1Quote: '« Le meilleur coach de boxe anglaise à Marrakech et partout au Maroc. J’ai passé un mois avec lui et ma perte de poids aujourd’hui est incroyable. Charly est la seule solution pour retrouver la forme — allez-y les yeux fermés. »',
      rv1Role: 'Transformation & Perte de poids · Avis Google',
      rv2Quote: '« J’ai redécouvert l’amour de la boxe grâce à Charly ! Coach personnel incroyable, je me suis senti comme un boxeur pro. Si vous voulez retrouver une forme de guerrier, Charly est le coach parfait ! »',
      rv2Role: 'Boxe & Préparation physique · Avis Google',
      rv3Quote: '« Merci beaucoup Charly pour tes entraînements !!! Tu as su t’adapter parfaitement à mes besoins et à ma grossesse pendant nos cours particuliers : un énorme merci pour ça et pour ta passion !!! »',
      rv3Role: 'Coaching privé adapté · Avis Google',
      rv4Quote: '« Coach de boxe fantastique ! Si vous voulez progresser et travailler les détails, c’est lui qu’il vous faut. Je le recommande aussi aux débutants, il n’a que d’excellents conseils à donner !! »',
      rv4Role: 'Technique & Débutants · Avis Google',
      rv5Quote: '« Coach au top, très à l’écoute, pédagogue et motivant. Il sait corriger avec patience et créer une excellente ambiance d’entraînement. »',
      rv5Role: 'Coaching Boxe & Fitness · Avis Google',
      rv6Quote: '« Excellente séance avec coach Charly ! Si vous êtes en vacances à Marrakech, il faut absolument le faire au moins une fois durant votre séjour. Très accueillant et très professionnel ! »',
      rv6Role: 'Séance séjour à Marrakech · Avis Google',
      faqEyebrow: 'Q&A · QUESTIONS FRÉQUENTES',
      faqTitle: 'Tout savoir <em>avant le 1er round</em>',
      faqLead: 'Matériel, déplacements à domicile, niveau requis et fonctionnement de l’académie enfants.',
      faqAside: 'Une question spécifique sur vos horaires, un domicile hors centre ou un coaching en duo ?',
      faqBtn: 'Poser la question sur WhatsApp',
      fq1Q: 'Faut-il déjà savoir boxer ou avoir son propre matériel ?',
      fq1A: 'Pas du tout. Tous les niveaux sont bienvenus, du grand débutant au boxeur confirmé. Pour les séances à domicile, Charly apporte gants, bandes, pattes d’ours, corde et matériel de renforcement.',
      fq2Q: 'Où se déroulent les séances à Marrakech ?',
      fq2A: 'Vous pouvez vous entraîner en salle de boxe équipée avec ring et sacs lourds, ou directement chez vous (maison, appartement, villa) ou à votre hôtel (Palmeraie, Guéliz, Hivernage, Amelkis, Route de l’Ourika).',
      fq3Q: 'À partir de quel âge les enfants peuvent-ils commencer ?',
      fq3A: 'L’Académie Enfants accueille les jeunes de 6 à 17 ans. L’enseignement est 100% éducatif et sécurisé, sans coups appuyés, axé sur la coordination, le respect et la confiance en soi.',
      fq4Q: 'Comment se déroule la première séance ?',
      fq4A: 'Nous faisons un bilan rapide de vos objectifs (perte de poids, prise de masse, boxe ou forme générale), puis place à la technique fondamentale et à un travail cardio/renforcement dosé à votre niveau.',
      fq5Q: 'Proposez-vous des séances en duo ou petit groupe à domicile ?',
      fq5A: 'Oui ! Couples, amis, familles ou groupes en séjour à Marrakech peuvent réserver des séances privées à domicile. Demandez un tarif groupe directement via le formulaire ou sur WhatsApp.',
      fq6Q: 'Comment réserver et comment fonctionnent les packs 10 / 20 séances ?',
      fq6A: 'Sélectionnez votre objectif et votre pack sur la page Réserver : votre message s’ouvre prêt à envoyer sur WhatsApp pour fixer le créneau. Les packs réduisent le tarif jusqu’à 250 DH la séance et restent flexibles selon votre agenda.',
      fq7Q: 'En quelles langues se déroule le coaching ?',
      fq7A: 'Les séances sont assurées en français et en anglais, idéal pour les résidents comme pour les visiteurs internationaux à Marrakech.',
      ctaEyebrow: 'PRÊT POUR LE ROUND 01 ?',
      ctaTitle: 'Réservez votre séance <em>aujourd’hui</em>',
      ctaLead: 'Coaching privé dès 350 DH — en salle ou directement à votre domicile à Marrakech.',
      ctaBtn1: 'Book Now · Choisir mon pack',
      ctaBtn2: 'WhatsApp Direct',
      adEyebrow: '01 · COACHING ADULTES · À DOMICILE',
      adTitle: 'Sur le ring & <em>à domicile</em>',
      adLead: 'Boxe anglaise, sparring encadré, renforcement musculaire, prise de masse et perte de poids à Marrakech.',
      adCh1Eyebrow: 'CHAPITRE 01 · VIDÉOS',
      adCh1Title: 'Séances <em>en mouvement</em>',
      adCh1Sub: 'Aperçu réel de l’intensité, du rythme aux pattes d’ours et du travail technique.',
      adCh2Eyebrow: 'CHAPITRE 02 · SUR LE RING',
      adCh2Title: 'Technique, garde & <em>sparring</em>',
      adCh2Sub: 'Travail de précision sur le ring, sac lourd et opposition encadrée en toute sécurité.',
      adCh3Eyebrow: 'CHAPITRE 03 · PRIVÉ · À DOMICILE',
      adCh3Title: 'Coaching à domicile & <em>boxe féminine</em>',
      adCh3Sub: 'Charly se déplace avec tout le matériel à votre domicile ou à votre hôtel à Marrakech.',
      adCh4Eyebrow: 'CHAPITRE 04 · CONDITIONNEMENT',
      adCh4Title: 'Force, explosivité & <em>team training</em>',
      adCh4Sub: 'Kettlebells, élastiques de vitesse, échelle de rythme et séances en petit groupe.',
      capVid1: 'Séance en action — Intensité & rythme',
      capVid2: 'Préparation & technique — Marrakech',
      capR1: 'Sparring encadré sur le ring',
      capR2: 'Technique & précision — Marrakech',
      q2: '« Chaque séance est construite pour vous rendre plus fort qu’hier — physiquement et mentalement. »',
      capV1: 'Séance privée à domicile',
      capBag: 'Puissance au sac lourd',
      capW: 'Boxe féminine & garde',
      q3: '« À domicile ou en salle, l’exigence reste la même : précision, intensité et résultats. »',
      capV2: 'Team training à domicile',
      capStr: 'Renforcement musculaire',
      capBnd: 'Vitesse & explosivité',
      capLad: 'Jeu de jambes',
      q4: '« On ne naît pas champion. On le devient round après round. »',
      adCta: 'Réserver votre séance — Dès 350 DH',
      adNext: 'Découvrir l’Académie Enfants →',
      kdEyebrow: '02 · ACADÉMIE ENFANTS & JEUNES',
      kdTitle: 'Discipline, respect & <em>confiance en soi</em>',
      kdLead: 'Un encadrement bienveillant et rigoureux pour aider les jeunes (6–17 ans) à canaliser leur énergie, développer leur coordination et prendre confiance.',
      capK1: 'Académie enfants — Esprit d’équipe',
      capK2: 'Boxe éducative & coordination',
      capK3: 'Conditionnement & discipline',
      q5: '« Transmettre le noble art aux enfants comme aux adultes est ma plus grande fierté. »',
      kdAgeEyebrow: 'TRANCHES D’ÂGE',
      kdAgeTitle: 'Un parcours adapté <em>à chaque âge</em>',
      kdAgeSub: 'Groupes dédiés ou coaching privé à domicile pour une progression sûre et motivante.',
      ka1Title: 'Éveil & Motricité',
      ka1Desc: 'Jeux d’équilibre, coordination œil-main, respect des règles et découverte ludique de la garde.',
      ka2Title: 'Technique & Discipline',
      ka2Desc: 'Apprentissage des enchaînements, jeu de jambes, pattes d’ours et maîtrise de soi.',
      ka3Title: 'Préparation & Confiance',
      ka3Desc: 'Cardio athlétique, renforcement adapté à la croissance, précision technique et mental solide.',
      kP1Title: 'Sécurité & Pédagogie',
      kP1Desc: 'Apprentissage technique progressif sans coups appuyés, dans le respect total de l’enfant.',
      kP2Title: 'Motricité & Agilité',
      kP2Desc: 'Échelles de rythme, équilibre, réflexes et coordination œil-main.',
      kP3Title: 'Confiance & Respect',
      kP3Desc: 'Rigueur, écoute et fierté de progresser séance après séance.',
      kdCta: 'Inscrire votre enfant →',
      kdNext: 'Voir le Coaching Adultes',
      priceEyebrow: 'TARIFS & FORMULES',
      priceTitle: 'Coaching <em>privé</em>',
      priceLead: 'Des formules claires pour un suivi individuel à Marrakech. Réservation directe sur WhatsApp.',
      p1Tag: 'À LA SÉANCE',
      p1Title: 'Coaching Privé Classique',
      p1Unit: '1 heure de coaching individuel',
      p1Perk1: 'Bilan & échauffement technique',
      p1Perk2: 'En salle ou à domicile à Marrakech',
      p1Perk3: 'Gants et matériel fournis',
      p2Tag: 'PROGRESSION · POPULAIRE',
      p2Title: 'Pack 10 Séances Privées',
      p2Unit: 'Soit 300 DH / séance · Économie 500 DH',
      p2Perk1: 'Suivi progression technique & cardio',
      p2Perk2: 'Créneaux flexibles 7j/7',
      p2Perk3: 'Idéal transformation ou séjour à Marrakech',
      p3Tag: 'TRANSFORMATION',
      p3Title: 'Pack 20 Séances Privées',
      p3Unit: 'Soit 250 DH / séance · Meilleur tarif',
      p3Perk1: 'Programme complet boxe & physique',
      p3Perk2: 'Suivi perte de poids ou prise de masse',
      p3Perk3: 'Tarif le plus avantageux (-43%)',
      chooseBtn: 'Sélectionner',
      bookEyebrow: 'WHATSAPP DIRECT',
      bookTitle: 'Book <em>Now</em>',
      bookDesc: 'Sélectionnez vos préférences ci-contre. Votre message s’ouvre directement dans WhatsApp avec Charly Mathieu.',
      fName: 'Votre nom',
      fGoal: 'Objectif',
      fPack: 'Formule',
      fLoc: 'Lieu',
      fNote: 'Message (optionnel)',
      fSubmit: 'Envoyer sur WhatsApp',
      g1: 'Boxe',
      g2: 'Renforcement',
      g3: 'Prise de masse',
      g4: 'Perte de poids',
      g5: 'Enfants',
      pk1: '1h Classique — 350 DH',
      pk2: '10 Séances — 3 000 DH',
      pk3: '20 Séances — 5 000 DH',
      l1: 'En salle',
      l2: 'À domicile',
      waChoose: 'Choisir le numéro WhatsApp',
      waReady: 'Votre message est prêt.',
      waOpenLink: 'Ouvrir WhatsApp maintenant →',
      footDesc: 'Coaching privé de boxe anglaise, renforcement musculaire et préparation physique à Marrakech — en salle ou à domicile.',
      footNavTitle: 'Navigation',
      footContactTitle: 'Marrakech & Contact',
      footZones: 'Palmeraie · Guéliz · Hivernage · Amelkis · Ourika',
      footHours: '7j/7 · 07h00 – 23h30',
      footLangNote: 'Coaching FR / EN',
      dockBook: 'Book Now · 350 DH',
      dockBookKids: 'Inscrire · 350 DH',
      dockReserve: 'Réserver Maintenant',
    },
    en: {
      introKicker: 'MARRAKECH · ROUND 01',
      introBtn: 'Enter',
      navHome: 'Home',
      navAdults: 'Adults',
      navKids: 'Kids',
      navBooking: 'Rates & Book',
      navFaq: 'Q&A',
      navReserve: 'Book Now',
      heroEyebrow: 'CHARLY MATHIEU · ATHLETE & PRO BOXING COACH',
      heroTitle: 'The art of the ring,<br><em>in Marrakech.</em>',
      heroSub: 'Professional Boxing & Personal Fitness Coach. Strength conditioning, muscle gain, and weight loss — private coaching at home or in the gym.',
      heroCta1: 'Explore Coaching',
      heroCta2: 'Book Now — From 350 DH',
      pill1: '<strong>01</strong> Home & Gym',
      pill2: '<strong>02</strong> Adults & Kids',
      pill3: '<strong>03</strong> Gear Included',
      tr1Title: '100% Tailored',
      tr1Sub: 'Sessions adapted to your level and fitness goals',
      tr2Title: 'Home or Gym',
      tr2Sub: 'Palmeraie, Guéliz, Hivernage, Amelkis & Ourika',
      tr3Title: 'Adults & Youth',
      tr3Sub: '1-on-1 private, duo, and kids academy (6–17 yrs)',
      tr4Title: 'Fast Response',
      tr4Sub: 'Direct WhatsApp booking · Coaching in FR & EN',
      coachEyebrow: 'THE ATHLETE & CREST',
      coachTitle: 'Who is <em>Charly Mathieu?</em>',
      coachLead: 'More than a trainer: a complete athlete passing on the precision of boxing, physical discipline, and mental confidence.',
      capC1: 'Charly Mathieu — Private home coaching in Marrakech',
      coachBio: 'Charly Mathieu Boxing Coach Marrakech is your specialist for private sports coaching and in-home training in Marrakech, Morocco. Enjoy tailored sessions in boxing, fitness, conditioning, muscle strengthening, weight loss, athletic prep, cardio, endurance, mobility, core stability, and functional training — at your home or hotel or in partner gyms. Custom programs for women, men, children, beginners, experienced athletes, and visitors.',
      cp1Title: 'Pro Technique',
      cp1Desc: 'Guard, footwork, head movement, and precision pad work.',
      cp2Title: 'Home Coaching',
      cp2Desc: 'Charly brings all boxing & conditioning gear to you.',
      cp3Title: 'Real Results',
      cp3Desc: 'Weight loss, muscle gain, and championship mindset.',
      capC2: 'Strength conditioning & heavy bag',
      q1: '“Boxing is not just a fight in the ring. It is self-mastery, discipline, and pushing past every limit.”',
      discEyebrow: 'EXPERTISE',
      discTitle: 'Four training <em>pillars</em>',
      discLead: '100% personalized sessions tailored to your level and goals.',
      d1Title: 'Professional Boxing',
      d1Desc: 'Pure technique, footwork, pad work, defense, and supervised sparring.',
      d1Tag1: 'Pad Work',
      d1Tag2: 'Sparring',
      d2Title: 'Strength Conditioning',
      d2Desc: 'Functional power, athletic core stability, and explosiveness.',
      d2Tag1: 'Core Power',
      d2Tag2: 'Explosiveness',
      d3Title: 'Muscle Gain',
      d3Desc: 'Targeted hypertrophy, progressive intensity, and structured tracking.',
      d3Tag1: 'Hypertrophy',
      d3Tag2: 'Strength',
      d4Title: 'Weight Loss',
      d4Desc: 'High-intensity metabolic boxing to transform your physique.',
      d4Tag1: 'Cardio Boxing',
      d4Tag2: 'HIIT',
      procEyebrow: 'PROCESS',
      procTitle: 'How does <em>coaching start?</em>',
      procLead: 'A simple three-step path to start training this week in Marrakech.',
      st1Title: 'WhatsApp Check-In',
      st1Desc: 'Share your goal, level, and location preference (home or gym) in 30 seconds.',
      st2Title: 'Tailored First Session',
      st2Desc: 'Charly brings gloves, wraps, and drills calibrated to your pace for an effective Round 01.',
      st3Title: 'Round-by-Round Progress',
      st3Desc: 'Ongoing tracking, progressive intensity, and visible gains in technique, stamina, and physique.',
      worldsEyebrow: 'TWO WORLDS',
      worldsTitle: 'Choose your <em>path</em>',
      worldsLead: 'Explore ring and home sessions with our adult clients, or discover the dedicated kids academy.',
      w1Tag: '01 · ADULTS & HOME COACHING',
      w1Title: 'Adult Coaching',
      w1Desc: 'Boxing, sparring, muscle gain, and weight loss — watch videos and explore the gallery.',
      w1Cta: 'Explore Adult Coaching →',
      w2Tag: '02 · YOUTH & DISCIPLINE',
      w2Title: 'Kids Academy',
      w2Desc: 'Self-confidence, respect, coordination, and focused energy from a young age.',
      w2Cta: 'Discover Kids Academy →',
      vidEyebrow: 'IN MOTION',
      vidTitle: 'Live <em>intensity</em>',
      vidDesc: 'A real look inside a Marrakech session. Feel the pace, energy, and coaching precision.',
      vidTab1: 'Round 01 · Intensity',
      vidTab2: 'Round 02 · Technique',
      vidLabel: 'Private Marrakech session',
      vidUnmute: 'Unmute',
      vidMute: 'Mute',
      vidCta1: 'See all videos & photos',
      vidCta2: 'Book Now',
      revEyebrow: 'GOOGLE REVIEWS',
      revTitle: 'Training <em>with Charly</em>',
      revBadge: 'Google Reviews · Marrakech',
      revLead: 'Marrakech residents, visitors, beginners, and experienced athletes share their results with Charly Mathieu.',
      rv1Quote: '“The best English boxing trainer in Marrakech and all of Morocco. I spent one month with him and my weight transformation today is unbelievable. Charly is the only solution to get fit — close your eyes and train with him.”',
      rv1Role: 'Weight Loss & Fitness · Google Review',
      rv2Quote: '“Rediscovered my love for boxing thanks to Charly! Amazing personal trainer, I felt like a pro boxer! If you want to get back into warrior shape, Charly is the perfect coach!”',
      rv2Role: 'Boxing & Conditioning · Google Review',
      rv3Quote: '“Thank you so much, Charly, for your training sessions! You were able to perfectly adapt to my needs and my pregnancy during our private lessons — a huge thank you for that and for your passion!”',
      rv3Role: 'Tailored Private Coaching · Google Review',
      rv4Quote: '“Fantastic boxing coach! If you want to improve and work on the details, he is the one for you. I also recommend him to beginners; he has nothing but great advice to give!”',
      rv4Role: 'Technique & Beginners · Google Review',
      rv5Quote: '“Top-notch coach, very attentive, pedagogical, and motivating. He knows how to correct with patience and create an excellent training atmosphere.”',
      rv5Role: 'Boxing & Fitness Coaching · Google Review',
      rv6Quote: '“Excellent session with coach Charly! If you are here on vacation, you absolutely must do it at least once during your stay. Very welcoming, kind, and professional!”',
      rv6Role: 'Marrakech Holiday Session · Google Review',
      faqEyebrow: 'Q&A · FREQUENTLY ASKED',
      faqTitle: 'Everything to know <em>before Round 01</em>',
      faqLead: 'Equipment, home visits, beginner readiness, and how the kids academy works.',
      faqAside: 'Have a specific question about scheduling, a home outside the center, or duo coaching?',
      faqBtn: 'Ask directly on WhatsApp',
      fq1Q: 'Do I need boxing experience or my own equipment?',
      fq1A: 'Not at all. All levels are welcome, from first-time beginners to experienced boxers. For home sessions, Charly brings gloves, hand wraps, focus mitts, jump ropes, and conditioning gear.',
      fq2Q: 'Where do sessions take place in Marrakech?',
      fq2A: 'You can train in an equipped boxing gym with a full ring and heavy bags, or directly at your home (house, apartment, villa) or hotel (Palmeraie, Guéliz, Hivernage, Amelkis, Ourika Road).',
      fq3Q: 'What age can children start at the Kids Academy?',
      fq3A: 'The Kids Academy welcomes youth aged 6 to 17. Coaching is 100% educational and safe with zero heavy contact—focused on coordination, respect, and self-confidence.',
      fq4Q: 'What happens during the first session?',
      fq4A: 'We start with a brief assessment of your goals (weight loss, muscle gain, boxing technique, or general fitness), followed by core fundamentals and conditioning scaled to your pace.',
      fq5Q: 'Do you offer duo or small-group sessions at home?',
      fq5A: 'Yes! Couples, friends, families, and visiting groups can book private group sessions. Request a custom group quote via the booking form or WhatsApp.',
      fq6Q: 'How do I book, and how do the 10 / 20 session packs work?',
      fq6A: 'Choose your goal and package on the booking page: your pre-filled message opens in WhatsApp to lock in your time slots. Packs lower your rate down to 250 DH per session with flexible scheduling.',
      fq7Q: 'Which languages are sessions coached in?',
      fq7A: 'Sessions are coached fluently in both French and English, ideal for Marrakech residents and international visitors alike.',
      ctaEyebrow: 'READY FOR ROUND 01?',
      ctaTitle: 'Book your session <em>today</em>',
      ctaLead: 'Private coaching from 350 DH — in the gym or directly at your home in Marrakech.',
      ctaBtn1: 'Book Now · Choose my pack',
      ctaBtn2: 'Direct WhatsApp',
      adEyebrow: '01 · ADULT & HOME COACHING',
      adTitle: 'In the ring & <em>at home</em>',
      adLead: 'Boxing, supervised sparring, strength conditioning, muscle gain, and weight loss in Marrakech.',
      adCh1Eyebrow: 'CHAPTER 01 · VIDEOS',
      adCh1Title: 'Sessions <em>in motion</em>',
      adCh1Sub: 'Real training footage showing pace, focus mitts, and technical work.',
      adCh2Eyebrow: 'CHAPTER 02 · IN THE RING',
      adCh2Title: 'Technique, guard & <em>sparring</em>',
      adCh2Sub: 'Precision ring work, heavy bag rounds, and safely supervised sparring.',
      adCh3Eyebrow: 'CHAPTER 03 · PRIVATE & HOME COACHING',
      adCh3Title: 'Home coaching & <em>women’s boxing</em>',
      adCh3Sub: 'Charly travels with complete equipment to your home or hotel in Marrakech.',
      adCh4Eyebrow: 'CHAPTER 04 · CONDITIONING',
      adCh4Title: 'Strength, speed & <em>team training</em>',
      adCh4Sub: 'Kettlebells, resistance bands, agility ladders, and small-group sessions.',
      capVid1: 'Live session — Intensity & pace',
      capVid2: 'Conditioning & technique — Marrakech',
      capR1: 'Supervised ring sparring',
      capR2: 'Technique & precision — Marrakech',
      q2: '“Every session is built to make you stronger than yesterday — physically and mentally.”',
      capV1: 'Private home session',
      capBag: 'Heavy bag power',
      capW: 'Women’s boxing & guard',
      q3: '“At home or in the gym, the standard never changes: precision, intensity, and results.”',
      capV2: 'Home group training',
      capStr: 'Strength conditioning',
      capBnd: 'Speed & explosiveness',
      capLad: 'Footwork drills',
      q4: '“Champions are not born. They are forged round after round.”',
      adCta: 'Book your session — From 350 DH',
      adNext: 'Discover Kids Academy →',
      kdEyebrow: '02 · KIDS & YOUTH ACADEMY',
      kdTitle: 'Discipline, respect & <em>confidence</em>',
      kdLead: 'A supportive, structured environment helping young athletes (ages 6–17) channel energy, build coordination, and grow in confidence.',
      capK1: 'Kids academy — Team spirit',
      capK2: 'Youth boxing & coordination',
      capK3: 'Core & discipline',
      q5: '“Passing on the noble art to kids and adults alike is my greatest pride.”',
      kdAgeEyebrow: 'AGE PATHWAYS',
      kdAgeTitle: 'Tailored coaching <em>for every age</em>',
      kdAgeSub: 'Age-matched groups or private home coaching for safe, motivating progress.',
      ka1Title: 'Foundations & Balance',
      ka1Desc: 'Balance games, hand-eye coordination, respect for rules, and fun guard basics.',
      ka2Title: 'Technique & Discipline',
      ka2Desc: 'Boxing combinations, footwork ladders, pad work, and self-control.',
      ka3Title: 'Athletic Prep & Confidence',
      ka3Desc: 'Athletic cardio, growth-safe strength work, crisp technique, and strong mindset.',
      kP1Title: 'Safety & Pedagogy',
      kP1Desc: 'Progressive technical learning without heavy contact, respecting each child’s pace.',
      kP2Title: 'Agility & Coordination',
      kP2Desc: 'Ladder footwork, balance, reflexes, and hand-eye coordination.',
      kP3Title: 'Confidence & Respect',
      kP3Desc: 'Focus, listening, and pride in progressing session after session.',
      kdCta: 'Enroll your child →',
      kdNext: 'View Adult Coaching',
      priceEyebrow: 'RATES & BOOKING',
      priceTitle: 'Private <em>coaching</em>',
      priceLead: 'Clear packages for 1-on-1 coaching in Marrakech. Direct booking via WhatsApp.',
      p1Tag: 'SINGLE SESSION',
      p1Title: 'Classic Private Coaching',
      p1Unit: '1 hour of private coaching',
      p1Perk1: 'Assessment & technical warm-up',
      p1Perk2: 'In the gym or at home in Marrakech',
      p1Perk3: 'Gloves & equipment provided',
      p2Tag: 'PROGRESSION · POPULAR',
      p2Title: '10 Private Sessions Pack',
      p2Unit: '300 DH / session · Save 500 DH',
      p2Perk1: 'Technique & cardio progression tracking',
      p2Perk2: 'Flexible 7-day scheduling',
      p2Perk3: 'Ideal for transformation or stays in Marrakech',
      p3Tag: 'TRANSFORMATION',
      p3Title: '20 Private Sessions Pack',
      p3Unit: '250 DH / session · Best rate',
      p3Perk1: 'Complete boxing & physique program',
      p3Perk2: 'Weight loss or muscle gain coaching',
      p3Perk3: 'Lowest per-session rate (-43%)',
      chooseBtn: 'Select',
      bookEyebrow: 'DIRECT WHATSAPP',
      bookTitle: 'Book <em>Now</em>',
      bookDesc: 'Select your preferences below. Your message opens directly in WhatsApp with Charly Mathieu.',
      fName: 'Your name',
      fGoal: 'Goal',
      fPack: 'Package',
      fLoc: 'Location',
      fNote: 'Message (optional)',
      fSubmit: 'Send on WhatsApp',
      g1: 'Boxing',
      g2: 'Strength',
      g3: 'Muscle Gain',
      g4: 'Weight Loss',
      g5: 'Kids',
      pk1: '1h Classic — 350 DH',
      pk2: '10 Sessions — 3 000 DH',
      pk3: '20 Sessions — 5 000 DH',
      l1: 'In Gym',
      l2: 'Home / Hotel',
      waChoose: 'Choose the WhatsApp number',
      waReady: 'Your message is ready.',
      waOpenLink: 'Open WhatsApp now →',
      footDesc: 'Private boxing, strength conditioning, and personal fitness coaching in Marrakech — at the gym or your home.',
      footNavTitle: 'Navigation',
      footContactTitle: 'Marrakech & Contact',
      footZones: 'Palmeraie · Guéliz · Hivernage · Amelkis · Ourika',
      footHours: '7 days/week · 07:00 – 23:30',
      footLangNote: 'Coaching FR / EN',
      dockBook: 'Book Now · 350 DH',
      dockBookKids: 'Enroll · 350 DH',
      dockReserve: 'Book Now',
    },
  };

  let currentLang = 'fr';
  try {
    const saved = localStorage.getItem('cb_lang');
    if (saved === 'en' || saved === 'fr') currentLang = saved;
  } catch {}

  const heroVideo = document.getElementById('hero-video');
  const soundBtn = document.getElementById('video-sound-btn');

  function updateSoundBtnLabel() {
    if (!soundBtn || !heroVideo) return;
    const dict = i18n[currentLang];
    soundBtn.textContent = heroVideo.muted ? dict.vidUnmute : dict.vidMute;
  }

  function setLang(lang) {
    currentLang = lang;
    try { localStorage.setItem('cb_lang', lang); } catch {}
    document.documentElement.lang = lang;
    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === lang);
    });
    const noteEl = document.getElementById('client-note');
    if (noteEl) {
      noteEl.placeholder = lang === 'fr'
        ? 'Disponibilités, quartier / adresse, duo...'
        : 'Preferred days/times, address or area, duo...';
    }
    updateSoundBtnLabel();
  }

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => setLang(b.dataset.lang));
  });
  setLang(currentLang);

  // Homepage switchable training video player
  if (heroVideo) {
    document.querySelectorAll('.video-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.video-tab').forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');
        const nextSrc = tab.dataset.videoSrc;
        const nextPoster = tab.dataset.videoPoster;
        if (nextPoster) heroVideo.poster = nextPoster;
        const source = heroVideo.querySelector('source');
        if (source && nextSrc && source.getAttribute('src') !== nextSrc) {
          source.setAttribute('src', nextSrc);
          heroVideo.load();
          heroVideo.play().catch(() => {});
        }
      });
    });

    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        heroVideo.muted = !heroVideo.muted;
        if (!heroVideo.muted) heroVideo.play().catch(() => {});
        updateSoundBtnLabel();
      });
    }
  }

  // Interactive choice buttons
  document.querySelectorAll('.choice-group').forEach((group) => {
    const targetInput = document.getElementById(group.dataset.target);
    group.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        if (targetInput) targetInput.value = btn.dataset.value;
      });
    });
  });

  // Pre-select goal or package from URL params (?type=kids, ?pack=1|10|20)
  const params = new URLSearchParams(location.search);
  if (params.get('type') === 'kids') {
    const goalInput = document.getElementById('client-goal');
    if (goalInput) goalInput.value = 'Coaching Enfants';
    document.querySelectorAll('.choice-group[data-target="client-goal"] .choice-btn').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.value === 'Coaching Enfants');
    });
  }
  // Read the package value from the booking option so links and manual selection agree.
  const packKey = { '1': 'pk1', '10': 'pk2', '20': 'pk3' }[params.get('pack')];
  const packOptions = [...document.querySelectorAll('.choice-group[data-target="client-pack"] .choice-btn')];
  const packOption = packKey && packOptions.find((btn) => btn.dataset.i18n === packKey);
  if (packOption) {
    const packInput = document.getElementById('client-pack');
    if (packInput) packInput.value = packOption.dataset.value;
    packOptions.forEach((btn) => btn.classList.toggle('is-selected', btn === packOption));
  }

  document.querySelectorAll('.select-pack').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.pack;
      const sel = document.getElementById('client-pack');
      if (sel && val) sel.value = val;
      document.querySelectorAll('.choice-group[data-target="client-pack"] .choice-btn').forEach((c) => {
        c.classList.toggle('is-selected', c.dataset.value === val);
      });
      document.getElementById('reserver')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Lightbox for editorial gallery photos
  const galleryImgs = [...document.querySelectorAll('.ed-figure img')];
  if (galleryImgs.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close">×</button><img alt="">';
    document.body.appendChild(lb);
    const lbImg = lb.querySelector('img');
    const closeLb = () => { lb.hidden = true; };
    lb.querySelector('.lightbox-close').addEventListener('click', closeLb);
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
    galleryImgs.forEach((img) => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbImg.className = img.classList.contains('photo-bw') ? 'photo-bw' : 'photo-color';
        lb.hidden = false;
      });
    });
  }

  const form = document.getElementById('whatsapp-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('client-name').value.trim();
      const goal = document.getElementById('client-goal').value;
      const pack = document.getElementById('client-pack').value;
      const loc = document.getElementById('client-location').value;
      const note = document.getElementById('client-note').value.trim();
      const lines = currentLang === 'fr'
        ? [
            'Bonjour Charly, je souhaite réserver une séance privée.',
            `• Nom : ${name}`,
            `• Objectif : ${goal}`,
            `• Formule : ${pack}`,
            `• Lieu : ${loc}`,
            note ? `• Note : ${note}` : '',
          ]
        : [
            'Hello Charly, I would like to book a private session.',
            `• Name: ${name}`,
            `• Goal: ${goal}`,
            `• Package: ${pack}`,
            `• Location: ${loc}`,
            note ? `• Note: ${note}` : '',
          ];

      const selectedNumber = document.getElementById('client-wa-number')?.value;
      const recipient = selectedNumber === '212720098423' ? selectedNumber : WA_NUMBER;
      const waUrl = `https://wa.me/${recipient}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;

      // Save lead to CRM database silently without blocking WhatsApp on mobile
      try {
        fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({ name, goal, package: pack, location: loc, note, language: currentLang }),
        }).catch(() => {});
      } catch {}

      const confirmBox = document.getElementById('wa-confirm');
      const directLink = document.getElementById('wa-direct-link');
      if (directLink) directLink.href = waUrl;
      if (confirmBox) confirmBox.hidden = false;

      // Synchronous open prevents mobile Safari/Chrome popup blockers
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 3D Card Perspective Tilt (desktop pointer)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      });
    });
  }

  // Live Crimson Embers Canvas (respects reduced motion)
  const canvas = document.getElementById('embers-canvas');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    const embers = Array.from({ length: 34 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.1,
      vy: 0.25 + Math.random() * 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.2 + Math.random() * 0.5,
    }));
    function tickEmbers() {
      ctx.clearRect(0, 0, w, h);
      for (const p of embers) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(239, 35, 60, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(tickEmbers);
    }
    tickEmbers();
  }
})();
