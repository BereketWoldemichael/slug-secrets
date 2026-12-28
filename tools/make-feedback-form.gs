// Makes the private Slug Secrets feedback form in YOUR Google account and prints the line config.js needs.
// Paste into script.google.com and press Run. It only creates this form and an email alert to you.
function makeForm() {
  const f = FormApp.create('Slug Secrets feedback');
  f.setDescription('Thanks for helping. No sign-in, no name needed. Only Bereket reads this. Please leave out private or medical details. In an emergency call 911. CAPS answers any time at 831-459-2628.');
  f.setCollectEmail(false);
  try { f.setRequireLogin(false); } catch (e) {} // school accounts may only allow sign-in; use a personal Gmail so everyone can answer
  const kind = f.addMultipleChoiceItem().setTitle('What’s it about?').setRequired(true)
    .setChoiceValues(['Report a bug', 'Incorrect information', 'Suggest a resource', 'Suggest a feature', 'Something I couldn’t find', 'General feedback']);
  f.addParagraphTextItem().setTitle('What happened, or what should I know?').setRequired(true);
  const page = f.addTextItem().setTitle('Page (filled in for you, okay to delete)');
  f.addTextItem().setTitle('Want a reply? Leave an email or Instagram (optional)');
  f.setConfirmationMessage('Got it. Thank you for making this better for the next Slug.');
  try { f.setPublished(true); } catch (e) {}
  ScriptApp.newTrigger('tellMe').forForm(f).onFormSubmit().create();
  const url = f.createResponse().withItemResponse(kind.createResponse('Report a bug')).withItemResponse(page.createResponse('x')).toPrefilledUrl();
  const ids = url.match(/entry\.\d+/g);
  Logger.log("feedback: { url: '" + url.split('?')[0] + "', kindField: '" + ids[0] + "', pageField: '" + ids[1] + "' },");
  Logger.log('Read responses here: ' + f.getEditUrl());
}
function tellMe(e) {
  const lines = e.response.getItemResponses().map(r => r.getItem().getTitle() + '\n' + r.getResponse());
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Slug Secrets feedback', lines.join('\n\n'));
}
