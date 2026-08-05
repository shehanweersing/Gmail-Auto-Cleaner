function autoCleanGmail() {
  // 1. Permanently delete all items in Spam
  var spamThreads = GmailApp.getSpamThreads();
  for (var i = 0; i < spamThreads.length; i++) {
    GmailApp.moveThreadToTrash(spamThreads[i]); // Moves to Trash, or use Gmail.Users.Messages.remove for permanent delete
  }

  // 2. Delete Promotions older than 7 days (Change '7d' to '0d' if you want to delete ALL promotions instantly)
  var promoThreads = GmailApp.search('category:promotions older_than:7d');
  for (var j = 0; j < promoThreads.length; j++) {
    promoThreads[j].moveToTrash();
  }
}
//By Shehan Weerasinghe
