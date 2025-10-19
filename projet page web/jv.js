document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('appointmentForm');
  const formMsg = document.getElementById('formMsg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    
    formMsg.textContent = 'Merci ! Votre demande de rendez-vous a bien été reçue. Nous vous contacterons pour confirmer.';
    formMsg.style.color = 'green';
    
    form.reset();
  });
});