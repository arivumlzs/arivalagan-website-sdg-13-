// ==========================================
// 1. Checklist Progress Tracker (actions.html)
// ==========================================
function updateProgress() {
  const checkboxes = document.querySelectorAll('.checklist-items input[type="checkbox"]');
  const progressText = document.getElementById('progress-text');
  if (!checkboxes.length || !progressText) return;

  const checked = document.querySelectorAll('.checklist-items input[type="checkbox"]:checked').length;
  progressText.textContent = `${checked} of ${checkboxes.length} completed`;
}

document.addEventListener('DOMContentLoaded', () => {
  const checkboxes = document.querySelectorAll('.checklist-items input[type="checkbox"]');
  if (checkboxes.length) {
    checkboxes.forEach((box) => box.addEventListener('change', updateProgress));
    updateProgress();
  }

  // ==========================================
  // 2. Contact Us Custom Validation & Feedback (resources.html)
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const nameError = document.getElementById('name-error');
      const emailError = document.getElementById('email-error');
      const messageError = document.getElementById('message-error');
      const feedbackBox = document.getElementById('form-feedback');

      [nameInput, emailInput, messageInput].forEach((el) => el.classList.remove('input-error'));
      [nameError, emailError, messageError].forEach((el) => (el.textContent = ''));
      feedbackBox.style.display = 'none';

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameInput.value.trim().length < 2) {
        nameInput.classList.add('input-error');
        nameError.textContent = 'Please enter your full name (at least 2 characters).';
        isValid = false;
      }

      if (!emailPattern.test(emailInput.value.trim())) {
        emailInput.classList.add('input-error');
        emailError.textContent = 'Please enter a valid email address (e.g., name@example.com).';
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageInput.classList.add('input-error');
        messageError.textContent = 'Please enter a message of at least 10 characters.';
        isValid = false;
      }

      if (isValid) {
        feedbackBox.textContent = `Thank you, ${nameInput.value.trim()}! Your message regarding SDG 13 Climate Action has been sent successfully.`;
        feedbackBox.style.display = 'block';
        contactForm.reset();
      }
    });
  }

  // ==========================================
  // 3. Interactive Climate Quiz (actions.html)
  // ==========================================
  const quizData = [
    {
      question: 'What is the primary target of UN SDG 13?',
      options: [
        'Take urgent action to combat climate change and its impacts',
        'Promote digital currencies and banking',
        'Build deep sea observation facilities',
        'Increase industrial plastic production'
      ],
      correctIndex: 0
    },
    {
      question: 'Which of the following is a major cause of global greenhouse gas emissions?',
      options: [
        'Walking and cycling',
        'Burning fossil fuels (coal, oil, and gas)',
        'Planting native trees',
        'Switching off unused electronics'
      ],
      correctIndex: 1
    },
    {
      question: 'What is the target year set for reaching the UN Sustainable Development Goals?',
      options: ['2026', '2030', '2050', '2100'],
      correctIndex: 1
    }
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  const quizModal = document.getElementById('quiz-modal');
  const quizBtn = document.getElementById('quiz-btn');
  const closeQuizBtn = document.getElementById('close-quiz-btn');
  const nextQuizBtn = document.getElementById('next-quiz-btn');
  const quizQuestion = document.getElementById('quiz-question');
  const quizOptions = document.getElementById('quiz-options');
  const progressIndicator = document.getElementById('quiz-progress-indicator');

  function loadQuestion() {
    const currentQ = quizData[currentQuestionIndex];
    quizQuestion.textContent = `${currentQuestionIndex + 1}. ${currentQ.question}`;
    quizOptions.innerHTML = '';
    nextQuizBtn.style.display = 'none';
    progressIndicator.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;

    currentQ.options.forEach((optText, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        const allButtons = quizOptions.querySelectorAll('.quiz-opt-btn');
        allButtons.forEach((b) => (b.disabled = true));

        if (index === currentQ.correctIndex) {
          btn.classList.add('correct');
          score++;
        } else {
          btn.classList.add('incorrect');
          allButtons[currentQ.correctIndex].classList.add('correct');
        }
        nextQuizBtn.style.display = 'inline-block';
      });
      quizOptions.appendChild(btn);
    });
  }

  if (quizBtn && quizModal) {
    quizBtn.addEventListener('click', () => {
      currentQuestionIndex = 0;
      score = 0;
      quizModal.style.display = 'flex';
      loadQuestion();
    });

    closeQuizBtn.addEventListener('click', () => {
      quizModal.style.display = 'none';
    });

    nextQuizBtn.addEventListener('click', () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < quizData.length) {
        loadQuestion();
      } else {
        quizQuestion.textContent = 'Quiz Completed!';
        quizOptions.innerHTML = `<p style="font-size: 1rem; color: #1f2937;">You scored <strong>${score}</strong> out of <strong>${quizData.length}</strong> on SDG 13 Climate Action!</p>`;
        nextQuizBtn.style.display = 'none';
        progressIndicator.textContent = 'Finished';
      }
    });
  }

  // ==========================================
  // 4. Interactive Learn Cards Modal (learn.html)
  // ==========================================
  const topicDetails = {
    'fossil-fuels': {
      icon: '🏭',
      title: 'What are Fossil Fuels?',
      content: `
        <p style="margin-bottom: 10px;"><strong>Fossil fuels</strong>—coal, crude oil, and natural gas—are energy sources formed over millions of years from the buried remains of ancient plants and organisms.</p>
        <p style="margin-bottom: 10px;">When burned to generate electricity, power factories, or fuel cars and airplanes, they release massive amounts of carbon dioxide (CO₂) and nitrous oxide into the atmosphere.</p>
        <p><strong>Impact:</strong> According to the UN, fossil fuels account for over <strong>75% of global greenhouse gas emissions</strong> and nearly 90% of all carbon dioxide emissions.</p>
      `
    },
    'deforestation': {
      icon: '🌲',
      title: 'What is Deforestation?',
      content: `
        <p style="margin-bottom: 10px;"><strong>Deforestation</strong> is the large-scale clearing or thinning of forests for agriculture, logging, mining, or urban expansion.</p>
        <p style="margin-bottom: 10px;">Healthy forests act as vital <em>carbon sinks</em>, absorbing billions of tonnes of CO₂ from the air every year.</p>
        <p><strong>Impact:</strong> Cutting down or burning trees stops them from absorbing carbon and releases all the carbon stored inside their wood back into the atmosphere.</p>
      `
    },
    'greenhouse-gases': {
      icon: '☁️',
      title: 'What are Greenhouse Gases?',
      content: `
        <p style="margin-bottom: 10px;"><strong>Greenhouse gases</strong> (such as carbon dioxide, methane, and nitrous oxide) are gases in Earth's atmosphere that trap heat from the sun.</p>
        <p style="margin-bottom: 10px;">While a natural level of greenhouse gases keeps Earth warm enough to support life, human industrial activity has thickened this heat-trapping blanket.</p>
        <p><strong>Impact:</strong> Excess heat becomes trapped near the Earth's surface, driving global warming and destabilizing weather systems.</p>
      `
    },
    'unsustainable-consumption': {
      icon: '🛒',
      title: 'What is Unsustainable Consumption?',
      content: `
        <p style="margin-bottom: 10px;"><strong>Unsustainable consumption</strong> happens when society produces, buys, and discards goods faster than the planet's natural resources can regenerate.</p>
        <p style="margin-bottom: 10px;">Fast fashion, single-use plastics, excessive food waste, and high household energy use all require heavy manufacturing and global shipping.</p>
        <p><strong>Impact:</strong> Every product carries a carbon footprint from extraction to landfill, making mindful buying and recycling essential to SDG 13.</p>
      `
    },
    'rising-temperatures': {
      icon: '🌡️',
      title: 'Rising Global Temperatures',
      content: `
        <p style="margin-bottom: 10px;"><strong>Rising temperatures</strong> refer to the steady long-term increase in Earth's average surface and ocean temperatures.</p>
        <p style="margin-bottom: 10px;">The past decade has been the warmest in recorded human history, with global temperatures already roughly 1.1°C to 1.2°C above pre-industrial levels.</p>
        <p><strong>Impact:</strong> Warmer temperatures accelerate glacier and polar ice melt, causing global sea levels to rise and threatening coastal cities.</p>
      `
    },
    'intense-heatwaves': {
      icon: '🌊',
      title: 'More Intense Heatwaves',
      content: `
        <p style="margin-bottom: 10px;"><strong>More intense heatwaves</strong> are prolonged periods of dangerously high temperatures that happen more frequently and last longer due to climate change.</p>
        <p style="margin-bottom: 10px;">Both land and ocean heatwaves are becoming more severe worldwide.</p>
        <p><strong>Impact:</strong> Extreme heat increases risks of heatstroke, strains electricity grids, dries out soil, triggers wildfires, and bleaches coral reefs.</p>
      `
    },
    'rainfall-patterns': {
      icon: '🌧️',
      title: 'Changes in Rainfall Patterns',
      content: `
        <p style="margin-bottom: 10px;"><strong>Changes in rainfall patterns</strong> occur because a warmer atmosphere holds more moisture—about 7% more water vapor for every 1°C of warming.</p>
        <p style="margin-bottom: 10px;">This disrupts the natural water cycle across regions.</p>
        <p><strong>Impact:</strong> Wet regions face heavier monsoon storms and severe flash flooding, while dry regions suffer longer, harsher droughts that threaten crops and drinking water.</p>
      `
    },
    'ecosystems-communities': {
      icon: '🌿',
      title: 'Risks to Ecosystems and Communities',
      content: `
        <p style="margin-bottom: 10px;"><strong>Risks to ecosystems and communities</strong> affect both wildlife habitats and human livelihoods around the globe.</p>
        <p style="margin-bottom: 10px;">Plant and animal species struggle to adapt quickly enough to shifting climates, leading to biodiversity loss.</p>
        <p><strong>Impact:</strong> Human communities—especially coastal towns, farmers, and developing nations—face food shortages, water scarcity, health risks, and climate displacement.</p>
      `
    }
  };

  const clickableCards = document.querySelectorAll('.clickable-card');
  const topicModal = document.getElementById('topic-modal');
  const topicModalIcon = document.getElementById('topic-modal-icon');
  const topicModalTitle = document.getElementById('topic-modal-title');
  const topicModalBody = document.getElementById('topic-modal-body');
  const closeTopicBtn = document.getElementById('close-topic-btn');
  const doneTopicBtn = document.getElementById('done-topic-btn');

  function openTopicModal(topicKey) {
    const data = topicDetails[topicKey];
    if (!data || !topicModal) return;

    topicModalIcon.textContent = data.icon;
    topicModalTitle.textContent = data.title;
    topicModalBody.innerHTML = data.content;
    topicModal.style.display = 'flex';
  }

  function closeTopicModal() {
    if (topicModal) topicModal.style.display = 'none';
  }

  if (clickableCards.length && topicModal) {
    clickableCards.forEach((card) => {
      card.addEventListener('click', () => {
        openTopicModal(card.getAttribute('data-topic'));
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openTopicModal(card.getAttribute('data-topic'));
        }
      });
    });

    closeTopicBtn.addEventListener('click', closeTopicModal);
    doneTopicBtn.addEventListener('click', closeTopicModal);

    topicModal.addEventListener('click', (e) => {
      if (e.target === topicModal) closeTopicModal();
    });
  }
});