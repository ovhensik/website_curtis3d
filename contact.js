const copyEmailButton = document.querySelector('[data-copy-email]');
const copyStatus = document.querySelector('.copy-status');

copyEmailButton.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(copyEmailButton.dataset.copyEmail);
        copyStatus.textContent = 'Email copied';
    } catch (error) {
        copyStatus.textContent = 'Could not copy email. Select the address to copy it.';
        console.error('Unable to copy the contact email address.', error);
    }
});
