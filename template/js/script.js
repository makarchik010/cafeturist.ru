fancyLang={
    lang: "ru",
       i18n: {
           ru: {
               CLOSE: "Закрыть",
               NEXT: "Далее",
               PREV: "Назад",
               ERROR: "Не удается загрузить ресурс",
               PLAY_START: "Запустить слайдшоу",
               PLAY_STOP: "Пауза",
               FULL_SCREEN: "На полный экран",
               THUMBS: "Превью",
               DOWNLOAD: "Скачать",
               SHARE: "Поделиться",
               ZOOM: "Масштаб"
           }
       }
   };
   
function changeLang() {

    $('#langSwitch .item').not('#gTranslate').click(function (event) {
        var c = '/ru/' + $(this).data('lang');
        $.cookie.raw = true;
        $.cookie('googtrans', c, {
            expires: 7,
            path: '/'
        });
        var d = location.host.split('.');
        if (d.length == 3) {
            d.shift();
            $.cookie('googtrans', c, {
                expires: 7,
                path: '/',
                domain: '.' + d[0] + '.' + d[1]
            });
        }
        location.reload();
    });

    $('#gTranslate').click(function (event) {
        $(document.getElementById(':0.targetLanguage')).trigger('click');
        $('#current-lang').attr('class', '')
    });

    $('.btn-more_lang').on('click', function (e) {
        $('#langSwitch').slideToggle(300).attr("tabindex",-1).focus();
    });

    $('#langSwitch .item').on('click', function () {
        $('#langSwitch').slideUp();
    })

    //устанвливает иконку языка в шапке
    var googtrans = $.cookie('googtrans');
    if (googtrans) {
        var lang_class = googtrans.split('/')[2] // текущий язык из cookie
        $('#current-lang').attr('class', '').addClass(lang_class)
    }

}
function placeFooter() {
    var fh = $('footer').outerHeight();
    $('body').css({
        'padding-bottom' : fh
    });


}
$(window).resize(function(event) {
    placeFooter();
});
function getReserv() {

    function setReserveDate() {
        $.datepicker.regional['ru'] = ({
            closeText: 'Закрыть',
            prevText: '&#x3c;Пред',
            nextText: 'След&#x3e;',
            currentText: 'Сегодня',
            monthNames: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
            monthNamesShort: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
            dayNames: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
            dayNamesShort: ['вск', 'пнд', 'втр', 'срд', 'чтв', 'птн', 'сбт'],
            dayNamesMin: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
            dateFormat: 'dd M ',
            firstDay: 1,
            isRTL: false,
            minDate: "0",
            maxDate: "+3m",
            onSelect: function(d){
                $('#reserv-date').val(d);
                $('#select-time-list').removeClass('op')
            }
        })

        $('#select-date-list').datepicker($.datepicker.regional["ru"]);
        //выводим текущую дату
        var curDate = new Date();
        var day = $.datepicker.formatDate('d', curDate);
        var mon = parseInt($.datepicker.formatDate('m', curDate)) - 1;
        mon = $.datepicker.regional['ru'].monthNamesShort[mon]
        $('#reserv-date').val(day + " " + mon);

        $('#reserv-date').on('click',function(){
            $('#select-date-list').addClass('op')
        })

        $(document).mouseup(function (e){
            var block = $("#select-date").parent();
            if (!block.is(e.target)
                && block.has(e.target).length === 0) {
                    $('#select-date-list').removeClass('op');
            }
        });

    }

    function setReserveTime() {
        $('#reserv-time').on('click',function(){
            $('#select-time-list').addClass('op')
        })
        $(document).mouseup(function (e){
            var block = $("#select-time").parent();
            if (!block.is(e.target)
                && block.has(e.target).length === 0) {
                    $('#select-time-list').removeClass('op');
            }
        });
        $('#select-time-list').on('click','li',function(){
            var t = $(this).text();
            $('#reserv-time').val(t)
            $('#select-time-list').removeClass('op');
        })

    }
    function setReservePerson() {
        $('#reserv-person').on('click',function(){
            $('#select-person-list').addClass('op')
        })
        $(document).mouseup(function (e){
            var block = $("#select-person").parent();
            if (!block.is(e.target)
                && block.has(e.target).length === 0) {
                    $('#select-person-list').removeClass('op');
            }
        });
        $('#select-person-list').on('click','li',function(){
            var t = $(this).text();
            $('#reserv-person').val(t)
            $('#select-person-list').removeClass('op');
        })

    }


    setReserveDate()
    setReserveTime()
    setReservePerson()
}

$(document).ready(function () {
    placeFooter();
    changeLang()
    getReserv()
    $('#langSwitch').on('blur', function(){
      $(this).slideUp();
    });
 $.mobilePanel({'navbar':'.top-nav'});
    //меню
    // $('.level1.parent>a').on('click', function () {
    //     $(this).parent().toggleClass('op').siblings().removeClass('op')
    //     return false
    // });
    //табсы
    $('.nav-tabs, .Gallery-tabs ').on('click', function (e) {
        var target = $(e.target);
        target.addClass('active').siblings().removeClass('active')
        $(this).find('[data-tab-id]').each(function () {
            var id = $(this).data('tabId')
            if ($(this).hasClass('active')) {
                $('#' + id + '').removeClass('hidden').siblings().addClass('hidden')
            }
        })
    });
    //маска

    //модалка
    // $('#op-popup-1').fancybox({
    //     smallBtn:false,
    // })
    $('.fancybox').fancybox({
        smallBtn:false,
    });
    $('[data-tab-type]').on('click', function () {
        $(this).addClass('active').siblings().removeClass('active')
        var type = $(this).data('tabType');
        $('.events-grid, .events-list').find('[data-type]').removeClass('hidden')
        if (type =='all') return
        $('.events-grid, .events-list').find('[data-type]:not([data-type="' +type+ '"])').addClass('hidden')
    })
    if ($(window).width() <= 768) {
        $("li.parent > a").one("click", false);
        $('li.parent > a').on('click', function(e) {
        $('li.parent').not($(this).parent()).removeClass('on');
        $(this).parent().toggleClass('on');
});
    }

});


    /*Открыть попап формы зазказа звонка */
    $('.popupbtn').on('click', function() {
        $.fancybox.open($('.popup'), fancyLang);
        return false;
    })

    $('#menu122').on('click', function() {
        $.fancybox.open($('.popup'), fancyLang);
        return false;
    })

    

    /*Открыть попап формы зазказа звонка */
    $('.js-callback-btn').on('click', function() {
        $.fancybox.open($('.popup_callback'), fancyLang);
        return false;
    })

/* common form sender */

/* protect */

$('.form__protect').val('19X84-lider');
 
 $('.js-form-submit').on('submit', function(){
     var form=$(this);
     var error=$(this).parent().find('.form__error');
     var success=$(this).parent().find('.form__success');
     var url=$(this).attr('action');
     var submit=$('.form__submit', this);
 
     
     error.hide();
     success.hide();
     submit.prop('disable', true);
 
     $.ajax({
         url: url,
         type: "post",
         data: $(this).serialize(),
         dataType: 'json',
         success: function(response) {
             if (response.status == 'success') {
                 error.hide();
                 submit.prop('disable', false);
                 form.slideUp(300, function() {
                     success.slideDown();
                 });
                 setTimeout(function() {
                     $.fancybox.close();
                     form.slideDown();
                     success.hide();
                 }, 10000);
                 
             } else {
                 error.show();
             }
             
         }
     }).fail(function(response) {
         error.show();
         console.log(response);
     });
 
     return false;
 });