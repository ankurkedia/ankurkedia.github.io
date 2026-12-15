/** Run createRsvpForm() once. It creates the form + a linked Sheet and logs their URLs (View > Logs / Execution log). */
function createRsvpForm() {
  var form = FormApp.create('RSVP – Ankur Kedia & Nikita Jiwrajka Wedding');
  form.setDescription('Kindly confirm your presence for the celebrations on 23–24 February 2027, Jhunjhunu, Rajasthan.');
  form.addTextItem().setTitle('Guest Name').setRequired(true);
  form.addTextItem().setTitle('Phone Number').setRequired(true);
  form.addTextItem().setTitle('Number of Guests').setRequired(true)
    .setValidation(FormApp.createTextValidation().requireNumber().build());
  form.addCheckboxItem().setTitle('Events Attending')
    .setChoiceValues(['Sangeet', 'Wedding Ceremony', 'Reception']).setRequired(true);
  form.addTextItem().setTitle('Arrival Date & Time');
  form.addParagraphTextItem().setTitle('Message for the Couple');
  var ss = SpreadsheetApp.create('RSVP Responses – Ankur & Nikita Wedding');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  Logger.log('Form (share with guests): ' + form.getPublishedUrl());
  Logger.log('Form (edit): ' + form.getEditUrl());
  Logger.log('Responses sheet: ' + ss.getUrl());
}
