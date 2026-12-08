/* ==========================================================================
   PARK SANG-UN — PERSONAL PR PORTFOLIO INTERACTIONS
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Project Detail Modal Data
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    academy: {
      category: 'COACHING SYSTEM & DATA',
      title: '의왕 베이스볼 아카데미 1:1 데이터 피드백 시스템',
      image: 'assets/work-academy.png',
      imagePosClass: 'img-pos-academy',
      summary:
        "유소년반(8명 정원)과 성인·엘리트 '1회 원포인트 레슨' 프로그램을 기획·운영하며 240fps 영상 분석 및 월간 개인 성장 리포트(PPTX/PDF) 체계를 도입한 프로젝트.",
      intent:
        '기존 야구 레슨 현장의 추상적인 구두 지도에서 벗어나, 선수 본인과 학부모가 현재 동작의 문제점과 개선 방향을 객관적인 영상·수치 근거로 명확히 이해할 수 있는 레슨 구조를 설계하고자 기획했습니다.',
      execution:
        '레슨 전·후 240fps 초고속 카메라 촬영과 핵심 키네틱 체인 구간 캡처를 표준화하고, Notion·Google Sheets 기반 수강생 DB에 누적 기록을 관리했습니다. 매월 PPTX/PDF 형태의 개인 성장 리포트를 발행하여 직관적인 시각 비교를 제공했습니다.',
      impact:
        '학부모와 선수가 이해하기 어려운 생체역학 용어를 직관적인 시각 자료와 쉬운 피드백 언어로 전환하여 레슨 이해도와 재등록률을 극대화함.',
      metrics: [
        { label: 'PROGRAM FORMAT', value: '유소년 8명 정원 / 1:1 원포인트' },
        { label: 'ANALYSIS SPEC', value: '240fps 영상 + 월간 PPTX/PDF 리포트' },
      ],
      tags: ['#의왕베이스볼아카데미', '#240fps분석', '#월간성장리포트', '#데이터피드백'],
    },
    channel: {
      category: 'SPORTS MEDIA & BRANDING',
      title: "야구 콘텐츠 채널 '야구공원 (@baseball part)' 런칭",
      image: 'assets/ingu.png',
      imagePosClass: 'img-pos-channel',
      summary:
        "무표정한 야구공 마스코트 '공인구(애칭: 인구)'와 KBO 10개 구단 캐릭터 바리에이션을 기획하여 야구 규칙, 상식, 리그 소식을 전달하는 인스타그램 미디어 프로젝트.",
      intent:
        '야구 입문자와 기존 팬 모두가 부담 없이 야구 규칙, 상식, 리그 이슈를 접할 수 있도록 친근하면서도 일관된 아이덴티티를 가진 오리지널 스포츠 미디어 브랜드를 구축하고자 시작했습니다.',
      execution:
        "생성형 AI 비주얼 툴로 무표정한 야구공 마스코트 '공인구(인구)'와 KBO 10개 구단 테마 캐릭터 원화를 제작하고, 말풍선·자막·효과음을 결합한 카드뉴스 및 숏폼 제작 템플릿을 표준화했습니다.",
      impact:
        '생성형 AI 비주얼 툴로 캐릭터 원화를 제작하고 말풍선·자막·효과음을 결합한 템플릿을 구축해 대중성과 시각적 통일성을 동시에 확보함.',
      metrics: [
        { label: 'ORIGINAL IP', value: "마스코트 '공인구(인구)' & KBO 10구단" },
        { label: 'WORKFLOW', value: '생성형 AI 원화 + 모듈형 콘텐츠 템플릿' },
      ],
      tags: ['#야구공원', '#baseball_part', '#생성형AI콘텐츠', '#스포츠브랜딩'],
    },
    scouting: {
      category: 'PERFORMANCE ANALYSIS',
      title: '전국대회 대비 전력 분석 및 스카우팅 리포트',
      image: 'assets/work-scouting.png',
      imagePosClass: 'img-pos-scouting',
      summary:
        '모교 안양 연현초등학교 야구부 코치로서 전국대회 본선(서울 사당초전 등)을 앞두고 상대 팀의 투타 성향과 경기 패턴을 분석한 실전 전력 분석 프로젝트.',
      intent:
        '전국대회 본선이라는 단기전 무대에서 선수들이 막연한 긴장 대신 명확한 경기 플랜을 가지고 타석과 마운드에 설 수 있도록 실전 중심의 전력 분석 체계를 도입했습니다.',
      execution:
        '서울 사당초전 등 주요 대진을 앞두고 상대 투수의 구종·코스 패턴과 타선별 타구 분포·작전 성향을 정리한 스카우팅 리포트를 제작하고, 훈련 세션에 제약 주도 접근법(CLA)과 메커니즘 교정을 접목했습니다.',
      impact:
        '상대 팀 데이터 기반의 맞춤형 대응 전략을 수립하고, 유소년 선수의 성장기 신체 특성을 고려한 투구·타격 메커니즘 교정을 병행함.',
      metrics: [
        { label: 'TARGET TEAM', value: '안양 연현초 야구부 (모교)' },
        { label: 'FOCUS AREA', value: '투타 성향 분석 · 성장기 메커니즘 교정' },
      ],
      tags: ['#연현초야구부', '#전력분석', '#스카우팅리포트', '#유소년메커니즘'],
    },
  };

  /* ------------------------------------------------------------------------
     2. Header Scroll State, Mobile Nav & Active Section Highlight
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('main > section[id]'));

    const updateHeaderStyle = () => {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 40);
    };

    const setActiveLink = (sectionId) => {
      navLinks.forEach((link) => {
        const isActive = link.dataset.section === sectionId;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const closeMobileNav = () => {
      if (!mainNav || !navToggle) return;
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', '메뉴 열기');
    };

    if (navToggle && mainNav) {
      navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          closeMobileNav();
        });
      });

      document.addEventListener('click', (event) => {
        if (
          mainNav.classList.contains('is-open') &&
          !mainNav.contains(event.target) &&
          !navToggle.contains(event.target)
        ) {
          closeMobileNav();
        }
      });
    }

    if ('IntersectionObserver' in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0,
        }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }

    updateHeaderStyle();
    window.addEventListener('scroll', updateHeaderStyle, { passive: true });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Fade-Up Reveal Animation
     ------------------------------------------------------------------------ */
  function initFadeUp() {
    const elements = Array.from(document.querySelectorAll('.fade-up'));
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Portfolio Interactive Modal
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalCloseBtn');
    const modalImage = document.getElementById('modalImage');
    const modalCustomVisual = document.getElementById('modalCustomVisual');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalSummary = document.getElementById('modalSummary');
    const modalIntent = document.getElementById('modalIntent');
    const modalExecution = document.getElementById('modalExecution');
    const modalImpact = document.getElementById('modalImpact');
    const modalMetrics = document.getElementById('modalMetrics');
    const modalTags = document.getElementById('modalTags');

    if (!modal) return;

    let lastFocusedElement = null;

    const openModal = (projectId) => {
      const data = PROJECTS[projectId];
      if (!data) return;

      lastFocusedElement = document.activeElement;

      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalIntent.textContent = data.intent;
      modalExecution.textContent = data.execution;
      modalImpact.textContent = data.impact;

      modalMetrics.innerHTML = data.metrics
        .map(
          (m) => `
          <div class="modal-kpi-item">
            <span class="modal-kpi-label">${m.label}</span>
            <span class="modal-kpi-value">${m.value}</span>
          </div>
        `
        )
        .join('');

      modalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');

      // Render either real project image or cloned editorial artwork
      if (data.customArtworkSelector) {
        const sourceArtwork = document.querySelector(data.customArtworkSelector);
        modalImage.hidden = true;
        modalImage.removeAttribute('src');
        modalCustomVisual.hidden = false;
        modalCustomVisual.innerHTML = sourceArtwork
          ? sourceArtwork.outerHTML
              .replaceAll('ballGrad', 'modalBallGrad')
              .replaceAll('ballShadow', 'modalBallShadow')
          : '';
      } else {
        modalCustomVisual.hidden = true;
        modalCustomVisual.innerHTML = '';
        modalImage.hidden = false;
        modalImage.className = `media-el ${data.imagePosClass || ''}`.trim();
        modalImage.alt = `${data.title} 대표 비주얼`;
        modalImage.src = data.image;
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      if (closeBtn) {
        closeBtn.focus();
      }
    };

    const closeModal = () => {
      if (!modal.classList.contains('is-open')) return;

      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');

      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    document.querySelectorAll('.project-card[data-project-id]').forEach((card) => {
      const projectId = card.dataset.projectId;

      card.addEventListener('click', () => openModal(projectId));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal(projectId);
        }
      });
    });

    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.stopPropagation();
        openModal(btn.dataset.openModal);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Clipboard Copy & Toast Notification
     ------------------------------------------------------------------------ */
  function initClipboardCopy() {
    const toast = document.getElementById('copyToast');
    const toastMessage = document.getElementById('toastMessage');
    let toastTimer = null;

    const showToast = (message) => {
      if (!toast || !toastMessage) return;
      toastMessage.textContent = message;
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('is-visible');
      }, 2600);
    };

    const copyToClipboard = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }

      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    };

    document.querySelectorAll('[data-copy-text], [data-copy-url]').forEach((button) => {
      button.addEventListener('click', async () => {
        const text = button.hasAttribute('data-copy-url')
          ? window.location.href
          : button.dataset.copyText;
        const label = button.dataset.copyLabel || '항목';

        try {
          await copyToClipboard(text);
          showToast(`${label}가 클립보드에 복사되었습니다.`);
        } catch {
          showToast('복사에 실패했습니다. 직접 선택해 복사해 주세요.');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initFadeUp();
    initProjectModal();
    initClipboardCopy();
  });
})();
