/* SaPS Static Site — faq.js
   Handles: FAQ accordion, category switching, live search */

(function () {
  'use strict';

  var faqData = [
    {
      id: 'saps',
      name: 'SaPS FAQs',
      icon: '❓',
      desc: 'General questions about SaPS and how it works',
      questions: [
        { q: 'What is SaPS?', a: 'SaPS (Salone Pemɛnt Swich) is Sierra Leone\'s national payment infrastructure. It connects banks, mobile money operators, and other financial institutions, enabling seamless interoperable payments — including card switching, instant transfers, wallet interoperability, bulk payments, and QR payments — across the country.' },
        { q: 'Who owns and operates SaPS?', a: 'SaPS is owned and operated as a national infrastructure entity under the oversight of the Bank of Sierra Leone (BSL). It serves all licensed financial institutions in the country as a neutral, shared utility.' },
        { q: 'Who regulates SaPS?', a: 'SaPS operates under the supervision of the Bank of Sierra Leone (BSL), the central bank of Sierra Leone. We comply with all national payment system regulations and maintain the highest standards of security and operational excellence.' },
        { q: 'How do I become a SaPS participant?', a: 'To become a participant, your institution must be licensed by the Bank of Sierra Leone. Contact our partnership team through the Contact page or email partnerships@saps.sl to begin the onboarding process. You will receive a participation agreement, technical specifications, and go-live support.' },
        { q: 'What types of institutions can connect to SaPS?', a: 'Commercial banks, microfinance institutions, mobile money operators, savings and loans companies, fintech companies, and other Bank of Sierra Leone-licensed financial service providers can connect to SaPS.' },
        { q: 'Is SaPS available 24/7?', a: 'Yes. SaPS payment services operate 24 hours a day, 7 days a week, 365 days a year. Our technical operations centre monitors the switch around the clock to ensure continuous availability.' },
        { q: 'What are SaPS business support hours?', a: 'Our business support team is available Monday to Friday, 8:00 AM – 5:00 PM (Sierra Leone time). Technical operations support is available 24/7 for participant institutions.' },
        { q: 'How does SaPS promote financial inclusion?', a: 'By connecting all financial institutions on a single interoperable network, SaPS makes it possible for any Sierra Leonean — regardless of which bank or mobile wallet they use — to send and receive money to any account. This breaks down barriers and brings formal financial services to more people across the country.' }
      ]
    },
    {
      id: 'card-switch',
      name: 'Card Switch',
      icon: '💳',
      desc: 'ATM and POS interoperability across Sierra Leone',
      questions: [
        { q: 'What is the SaPS Card Switch?', a: 'The SaPS Card Switch is the national card processing infrastructure that connects all bank ATMs and POS terminals in Sierra Leone. It allows any bank-issued debit or prepaid card to be used at any connected ATM or merchant terminal, regardless of which bank issued the card.' },
        { q: 'Which card schemes does SaPS Card Switch support?', a: 'The SaPS Card Switch supports domestic card schemes as well as international schemes including Visa, Mastercard, and UnionPay on connected terminals. All BSL-licensed banks issuing cards are eligible to participate.' },
        { q: 'Can I use my bank card at any ATM in Sierra Leone?', a: 'Yes. Through the SaPS Card Switch, your debit card issued by any participating bank can be used at any ATM or POS terminal in the SaPS network, giving you nationwide access to cash and payment services.' },
        { q: 'What transactions can I perform at an ATM through SaPS?', a: 'At SaPS-connected ATMs you can: withdraw cash, check your account balance, change your PIN, perform mini account statements, and in some cases make fund transfers. Available services may vary by terminal.' },
        { q: 'Why was my card declined at an ATM?', a: 'Card declines can occur for several reasons: insufficient funds, an incorrect PIN, a card that has not been activated for network use, a card that has been blocked, or a temporary communication issue. Contact your issuing bank\'s customer service for account-specific assistance.' },
        { q: 'What fees apply when I use another bank\'s ATM?', a: 'Inter-bank ATM fees are set by each participating bank. SaPS charges a small interchange fee for processing the transaction. Your bank will disclose applicable fees in its terms and conditions or on its fee schedule.' },
        { q: 'How do banks connect their ATMs to SaPS?', a: 'Participating banks integrate their ATM or POS networks by connecting to the SaPS host through ISO 8583-compliant messaging over a secure dedicated link. Our technical team provides full onboarding support and certification testing.' },
        { q: 'Is card transaction data secure?', a: 'Yes. All card transactions routed through SaPS are protected by PCI DSS-compliant processing, end-to-end encryption, and tokenisation. SaPS does not store sensitive card data beyond what is required for transaction settlement.' }
      ]
    },
    {
      id: 'instant-payment',
      name: 'Instant Payment System',
      icon: '⚡',
      desc: 'Real-time interbank and wallet transfers',
      questions: [
        { q: 'What is the SaPS Instant Payment System?', a: 'The SaPS Instant Payment System (SaPIP) is a real-time payment rail that enables immediate fund transfers between any two accounts in the SaPS network — whether bank-to-bank, bank-to-wallet, or wallet-to-bank — available around the clock.' },
        { q: 'How quickly does an instant payment reach the recipient?', a: 'SaPIP transfers are processed in real-time, typically completing within a few seconds. Both the sender and recipient receive immediate confirmation, and the funds are available in the recipient\'s account straight away.' },
        { q: 'What is alias-based payment?', a: 'Alias-based payment lets you send money using a recipient\'s mobile phone number, email address, or national ID number instead of a full account number. SaPS resolves the alias to the linked account behind the scenes, making payments faster and reducing errors.' },
        { q: 'Is there a transaction limit for instant payments?', a: 'Transaction limits are set by the Bank of Sierra Leone\'s regulatory guidelines and may be further customised by each participating institution. Your bank or mobile money provider will communicate the applicable limits for your account tier.' },
        { q: 'Can I use the Instant Payment System to pay merchants?', a: 'Yes. Through Request to Pay and QR payment features built on SaPIP, customers can pay merchants instantly at the point of sale or remotely, with funds transferred in real-time from the payer\'s account to the merchant\'s account.' },
        { q: 'What happens if an instant payment fails?', a: 'If a SaPIP transaction cannot be completed — due to an invalid account, system timeout, or other reason — the payment is automatically reversed and the funds are returned to the sender\'s account. Your institution\'s app or SMS notification will confirm the reversal.' },
        { q: 'Does SaPIP support bulk salary payments?', a: 'Bulk credit transfers (for salaries, pensions, and mass disbursements) are handled through the SaPS ACH (Automated Clearing House) service, which is distinct from SaPIP. Both services are available to participating institutions. Contact us for details on bulk payment onboarding.' },
        { q: 'How do developers integrate with SaPIP?', a: 'SaPIP integration is done via RESTful APIs using ISO 20022-compliant messaging. Participating institutions receive API credentials, sandbox access, and full documentation through the SaPS Developer Portal. Visit the Developers page for more information.' }
      ]
    },
    {
      id: 'international-gateway',
      name: 'International Payment Gateway',
      icon: '🌐',
      desc: 'Cross-border payments and remittances',
      questions: [
        { q: 'What is the SaPS International Payment Gateway?', a: 'The SaPS International Payment Gateway is the cross-border component of the national switch, connecting Sierra Leone\'s domestic payment infrastructure to international networks. It enables inbound and outbound remittances, foreign currency settlements, and integration with regional and global payment schemes.' },
        { q: 'Which international corridors are currently supported?', a: 'SaPS is actively expanding international connectivity. Current corridors include remittance links to the United Kingdom, United States, and neighbouring West African countries through partnerships with international money transfer operators and regional switch networks. Contact us for the latest list of supported corridors.' },
        { q: 'Can Sierra Leoneans abroad send money home through SaPS?', a: 'Yes. Through SaPS-connected remittance partners, diaspora Sierra Leoneans can send money directly to any bank account or mobile wallet within the SaPS network. Funds are credited in real-time or within minutes, depending on the sending corridor.' },
        { q: 'What currencies are supported for international transfers?', a: 'Inbound transfers can be received in USD, GBP, EUR, and other major currencies and are settled in Sierra Leonean Leones (SLL) at the prevailing exchange rate. Your receiving bank will apply its foreign exchange policy at the point of credit.' },
        { q: 'Are international payments through SaPS regulated?', a: 'Yes. All cross-border transactions through the SaPS gateway are processed in accordance with Bank of Sierra Leone foreign exchange regulations, AML/CFT requirements, and international compliance standards including FATF guidelines.' },
        { q: 'How do I receive an international remittance?', a: 'To receive funds sent via a SaPS-connected remittance channel, you simply need a bank account or registered mobile wallet at a participating institution. Share your account details or mobile alias with the sender, and the funds will be credited automatically once the transfer is processed.' },
        { q: 'How does SaPS ensure compliance on international transfers?', a: 'Every international transfer processed through the gateway goes through automated sanctions screening, AML transaction monitoring, and identity verification in line with BSL and international standards. Suspicious transactions are flagged for review before settlement.' },
        { q: 'Can businesses use the gateway for cross-border trade payments?', a: 'Yes. Businesses can use the SaPS International Payment Gateway for import and export trade settlements, subject to Bank of Sierra Leone foreign exchange regulations. Interested businesses should contact their bank, which acts as the gateway participant.' }
      ]
    }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    var searchInput   = document.getElementById('faq-search');
    var catButtons    = document.querySelectorAll('.faq-cat-item');
    var catIntroBox   = document.getElementById('faq-cat-intro');
    var catIntroIcon  = document.getElementById('faq-cat-intro-icon');
    var catIntroName  = document.getElementById('faq-cat-name');
    var catIntroMeta  = document.getElementById('faq-cat-meta');
    var accordionWrap = document.getElementById('faq-accordion');
    var noResults     = document.getElementById('faq-no-results');
    var noResultsTerm = document.getElementById('faq-no-results-term');
    var searchResults = document.getElementById('faq-search-results');
    var searchLabel   = document.getElementById('faq-results-label');
    var searchCount   = document.getElementById('faq-results-count');
    var searchTerm    = document.getElementById('faq-results-term');
    var normalView    = document.getElementById('faq-normal-view');
    var clearBtn      = document.getElementById('faq-clear-search');

    if (!searchInput) return;

    var activeId = 'saps';
    var openItems = {};

    // Build accordion for active category
    function renderCategory(id) {
      activeId = id;
      var cat = faqData.find(function (c) { return c.id === id; });
      if (!cat) return;

      // Update sidebar selection
      catButtons.forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-cat') === id);
      });

      // Update intro box
      if (catIntroIcon)  catIntroIcon.textContent  = cat.icon;
      if (catIntroName)  catIntroName.textContent  = cat.name;
      if (catIntroMeta)  catIntroMeta.textContent  = cat.desc + ' · ' + cat.questions.length + ' questions';

      // Build accordion items
      if (accordionWrap) {
        accordionWrap.innerHTML = '';
        cat.questions.forEach(function (item, index) {
          var key  = id + '-' + index;
          var isOpen = !!openItems[key];
          var div  = document.createElement('div');
          div.className = 'accordion-item';
          div.innerHTML =
            '<button class="accordion-trigger' + (isOpen ? ' open' : '') + '" data-key="' + key + '">' +
              '<span class="accordion-q">' + escapeHtml(item.q) + '</span>' +
              '<svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
            '</button>' +
            '<div class="accordion-body' + (isOpen ? ' open' : '') + '">' +
              '<p>' + escapeHtml(item.a) + '</p>' +
            '</div>';
          accordionWrap.appendChild(div);
        });

        // Attach toggle listeners
        accordionWrap.querySelectorAll('.accordion-trigger').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var key = btn.getAttribute('data-key');
            openItems[key] = !openItems[key];
            btn.classList.toggle('open', !!openItems[key]);
            var body = btn.nextElementSibling;
            if (body) body.classList.toggle('open', !!openItems[key]);
          });
        });
      }
    }

    // Search across all categories
    function runSearch(query) {
      query = query.trim().toLowerCase();
      if (!query) {
        showNormalView();
        return;
      }

      var allMatches = [];
      faqData.forEach(function (cat) {
        cat.questions.forEach(function (item) {
          if (item.q.toLowerCase().indexOf(query) >= 0 || item.a.toLowerCase().indexOf(query) >= 0) {
            allMatches.push({ cat: cat, item: item });
          }
        });
      });

      if (normalView)    normalView.style.display    = 'none';
      if (catIntroBox)   catIntroBox.style.display   = 'none';

      if (allMatches.length === 0) {
        if (noResults)     noResults.style.display     = 'block';
        if (searchResults) searchResults.style.display = 'none';
        if (noResultsTerm) noResultsTerm.textContent    = query;
        return;
      }

      if (noResults)     noResults.style.display     = 'none';
      if (searchResults) searchResults.style.display = 'block';
      if (searchCount)   searchCount.textContent      = allMatches.length;
      if (searchTerm)    searchTerm.textContent        = query;

      // Group by category
      if (searchResults) {
        searchResults.innerHTML = '';
        faqData.forEach(function (cat) {
          var catMatches = allMatches.filter(function (m) { return m.cat.id === cat.id; });
          if (!catMatches.length) return;

          var section = document.createElement('div');
          section.className = 'faq-section-group';
          section.innerHTML = '<h2><span>' + cat.icon + '</span> ' + escapeHtml(cat.name) + '</h2><div class="accordion-list"></div>';
          var list = section.querySelector('.accordion-list');

          catMatches.forEach(function (match) {
            var key = 'search-' + cat.id + '-' + match.item.q;
            var isOpen = !!openItems[key];
            var item = document.createElement('div');
            item.className = 'accordion-item';
            item.innerHTML =
              '<button class="accordion-trigger' + (isOpen ? ' open' : '') + '" data-key="' + key + '">' +
                '<span class="accordion-q">' + escapeHtml(match.item.q) + '</span>' +
                '<svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>' +
              '</button>' +
              '<div class="accordion-body' + (isOpen ? ' open' : '') + '">' +
                '<p>' + escapeHtml(match.item.a) + '</p>' +
              '</div>';
            item.querySelector('.accordion-trigger').addEventListener('click', function () {
              var k = this.getAttribute('data-key');
              openItems[k] = !openItems[k];
              this.classList.toggle('open', !!openItems[k]);
              this.nextElementSibling.classList.toggle('open', !!openItems[k]);
            });
            list.appendChild(item);
          });

          searchResults.appendChild(section);
        });
      }
    }

    function showNormalView() {
      if (normalView)    normalView.style.display    = 'block';
      if (catIntroBox)   catIntroBox.style.display   = 'flex';
      if (noResults)     noResults.style.display     = 'none';
      if (searchResults) searchResults.style.display = 'none';
    }

    // Category button listeners
    catButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-cat');
        openItems = {};
        searchInput.value = '';
        showNormalView();
        renderCategory(id);
      });
    });

    // Search input
    searchInput.addEventListener('input', function () {
      runSearch(searchInput.value);
    });

    // Clear search
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        showNormalView();
        renderCategory(activeId);
      });
    }

    // Initial render
    renderCategory('saps');
  });

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

})();
