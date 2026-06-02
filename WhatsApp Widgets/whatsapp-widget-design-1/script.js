document.getElementById('waBtn').onclick = function(){
    document.getElementById('waPopup').style.display='block';
};

document.getElementById('closeWa').onclick = function(){
    document.getElementById('waPopup').style.display='none';
};

document.getElementById('sendWa').onclick = function(){

    var phone = '919876543210'; // apna number

    var message = document.getElementById('waMessage').value;

    var url =
    'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);

    window.open(url,'_blank');
};