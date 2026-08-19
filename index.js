(function() {
    "use strict";

    // DOM elements
    const form = document.getElementById('jobForm');
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const position = document.getElementById('position');
    const experience = document.getElementById('experience');
    const resume = document.getElementById('resume');
    const fileDisplay = document.getElementById('fileDisplay');

    // error containers
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const positionError = document.getElementById('positionError');
    const experienceError = document.getElementById('experienceError');
    const resumeError = document.getElementById('resumeError');

    // helper: show error / success style
    function setFieldStatus(groupId, isValid, errorMsg = '') {
      const group = document.getElementById(groupId);
      if (!group) return;
      const errorEl = group.querySelector('.error-message');
      if (isValid) {
        group.classList.remove('error');
        group.classList.add('success');
        if (errorEl) errorEl.textContent = '';
      } else {
        group.classList.remove('success');
        group.classList.add('error');
        if (errorEl) errorEl.textContent = errorMsg;
      }
    }

    // validate single field (return bool)
    function validateName() {
      const val = fullName.value.trim();
      const isValid = val.length >= 2;
      setFieldStatus('fullNameGroup', isValid, isValid ? '' : 'Full name is required (min 2 chars)');
      return isValid;
    }

    function validateEmail() {
      const val = email.value.trim();
      // simple but robust email pattern
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const isValid = re.test(val);
      setFieldStatus('emailGroup', isValid, isValid ? '' : 'Please enter a valid email address');
      return isValid;
    }

    function validatePosition() {
      const val = position.value;
      const isValid = val !== '';
      setFieldStatus('positionGroup', isValid, isValid ? '' : 'Please select a position');
      return isValid;
    }

    function validateExperience() {
      const val = experience.value;
      const isValid = val !== '';
      setFieldStatus('experienceGroup', isValid, isValid ? '' : 'Please select your experience level');
      return isValid;
    }

    function validateResume() {
      const file = resume.files[0];
      let isValid = true;
      let msg = '';
      if (!file) {
        isValid = false;
        msg = 'Please upload your resume/CV';
      } else {
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
          isValid = false;
          msg = 'File exceeds 5MB limit';
        }
        // optional: check extension
        const ext = file.name.split('.').pop().toLowerCase();
        if (!['pdf', 'doc', 'docx'].includes(ext)) {
          isValid = false;
          msg = 'Please upload PDF, DOC or DOCX';
        }
      }
      setFieldStatus('resumeGroup', isValid, msg);
      // update file display
      if (file) {
        fileDisplay.textContent = file.name + ' (' + (file.size / 1024).toFixed(0) + ' KB)';
      } else {
        fileDisplay.textContent = 'No file chosen';
      }
      return isValid;
    }

    // realtime validation on blur (except file)
    fullName.addEventListener('blur', validateName);
    email.addEventListener('blur', validateEmail);
    position.addEventListener('blur', validatePosition);
    experience.addEventListener('blur', validateExperience);
    resume.addEventListener('change', function() {
      validateResume();
      // also update file name display
    });

    // submit handler
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // run all validators
      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isPositionValid = validatePosition();
      const isExperienceValid = validateExperience();
      const isResumeValid = validateResume();

      if (isNameValid && isEmailValid && isPositionValid && isExperienceValid && isResumeValid) {
        // gather data (just for demo)
        const formData = new FormData(form);
        const availability = document.querySelector('input[name="availability"]:checked');
        const skills = document.querySelectorAll('input[type="checkbox"]:checked');
        const skillValues = Array.from(skills).map(cb => cb.value).join(', ') || 'none';

        alert(
          '✅ Application submitted!\n\n' +
          'Name: ' + formData.get('fullName') + '\n' +
          'Email: ' + formData.get('email') + '\n' +
          'Position: ' + formData.get('position') + '\n' +
          'Experience: ' + formData.get('experience') + ' years\n' +
          'Availability: ' + (availability ? availability.value : '—') + '\n' +
          'Skills: ' + skillValues + '\n' +
          'Portfolio: ' + (formData.get('portfolio') || '—') + '\n' +
          'Cover letter: ' + (formData.get('coverLetter') || '—') + '\n' +
          'Resume: ' + (resume.files[0] ? resume.files[0].name : '—')
        );
        // optionally reset form (uncomment if you want)
        // form.reset(); 
        // fileDisplay.textContent = 'No file chosen';
        // clear all success/error states
      } else {
        // focus first invalid field
        const firstError = form.querySelector('.field-group.error input, .field-group.error select, .field-group.error textarea');
        if (firstError) firstError.focus();
      }
    });

    // reset clears styles and errors
    form.addEventListener('reset', function() {
      setTimeout(() => {
        // clear all statuses
        document.querySelectorAll('.field-group').forEach(g => {
          g.classList.remove('error', 'success');
          const err = g.querySelector('.error-message');
          if (err) err.textContent = '';
        });
        fileDisplay.textContent = 'No file chosen';
        // clear file input (reset doesn't clear file input in some browsers)
        resume.value = '';
        // clear portfolio value if needed? we keep as is.
      }, 10);
    });

  })();