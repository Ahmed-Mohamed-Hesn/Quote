var advice = [
  {
    'quote':"Be yourself; everyone else is already taken.",
    'auther' :"― Oscar Wilde"
  },
  {
    'quote':"So many books, so little time.",
    'auther' :"― Frank Zappa"
  },
  {
    'quote':"Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",
    'auther' :"― Bernard M. Baruch"
  },
  {
    'quote':"If you want to know what a man's like, take a good look at how he treats his inferiors, not his equals.",
    'auther' :"― J.K. Rowling, Harry Potter and the Goblet of Fire"
  },
  {
    'quote':"A room without books is like a body without a soul.",
    'auther' :"― Marcus Tullius Cicero"
  },
  {
    'quote':"I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
    'auther' :"― Marilyn Monroe"
  }
];


var previousNum = -1;

function getQuotes() {
  var num;
  do {
    num = Math.floor(Math.random() * advice.length);
  } while (num === previousNum);

  previousNum = num;
  console.log(num);
  

  document.getElementById('quote').innerHTML=advice[num].quote;
  document.getElementById('auther').innerHTML=advice[num].auther;
}
