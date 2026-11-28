var format_certificate_relative_expiration_date = function(colNumber, row){

    // Format relative expiration date
    var col = $('td:eq('+colNumber+')', row),
        checkin = parseInt(col.text());

    var date = new Date(checkin * 1000);
    var diff = moment().diff(date, 'days');
    var cls = diff > 0 ? 'danger' : (diff > -30 ? 'warning' : 'success');
    col.html('<span class="label label-'+cls+'"><span title="'+date+'">'+moment(date).fromNow()+'</span>');
}

var format_certificate_expiration_date = function(colNumber, row){
    
    var col = $('td:eq('+colNumber+')', row),
        checkin = parseInt(col.text());
    var date = new Date(checkin * 1000);
    col.html('<span title="'+moment(date).format('LLLL')+'">'+date+'</span>');
}

// Certificate expiration filter for button widget hash searches
var certificate_expiration_filter = function(colNumber, d){

    var now = moment().unix();
    var oneMonth = now + (30 * 24 * 60 * 60);

    if (d.search.value.match(/^certificate_expired$/)) {
        d.columns[colNumber].search.value = '< ' + now;
        d.search.value = '';
    } else if (d.search.value.match(/^certificate_soon$/)) {
        d.columns[colNumber].search.value = 'BETWEEN ' + now + ' AND ' + oneMonth;
        d.search.value = '';
    } else if (d.search.value.match(/^certificate_ok$/)) {
        d.columns[colNumber].search.value = '> ' + oneMonth;
        d.search.value = '';
    }
}
