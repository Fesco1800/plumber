/* -------------------- END User functions --------------------  */
function headerAffixate(mainMenu) {
  $(mainMenu).affix({
    offset: {
      top: function(){return $(mainMenu).outerHeight();}
    }
  });
}

function scrollAnimation(scroller) {
  $(scroller).on('click',function (e) {
    e.preventDefault();

    if(typeof $(this.hash).offset() !== "undefined") {
      $("html, body").animate({ 
        scrollTop: $(this.hash).offset().top 
      }, 300);
    }
  });
}

function datepickers(fields) {
  $(fields.field).datepicker(fields.setting);
}

function initIsotope(isotope) {
  var filters = [];

  var $grid = $(isotope.grid).isotope({
    itemSelector: isotope.item,
    layoutMode: isotope.layout,
    cellsByRow: {
      rowHeight: isotope.cellsbyrow_height
    }
  });

  $(isotope.tabButtons).on('click', function() {
    $('.options li a.active').removeClass('active');
    
    $(this).toggleClass('active');
    var filter = $(this).attr('data-filter');

    $grid.isotope({ filter: '.'+filter });
  });

}

function initContactForm(contactForms) {
  $(contactForms).removeAttr("novalidate");
  $(contactForms).submit(function (e) {
    e.preventDefault();

    $.post( baseURL+"cf/submit/", $(this).serializeArray(), function( data ) {
      if (data.status == "error" ) {
        $.toast({
          heading: 'Warning',
          text: data.message,
          showHideTransition: 'plain',
          icon: 'warning'
        });
      }
      else {
        $.toast({
          heading: 'Success',
          text: 'Your message has been sent!',
          showHideTransition: 'plain',
          icon: 'success'
        });

        $(contactForms)[0].reset();
      }
    });
  });
}

function initProgressBar(bar) {
  bar.forEach(function(element) {
    $(element.hook).progressbar({
      value: element.rate
    });
  });
}

function scrollSpyInit(scrollSpy) {
  ScrollPosStyler.init({
    scrollOffsetY: scrollSpy.scrollOffsetY
  });
}
  
function resizer(resizeDiv) {
  var referElem = document.getElementsByClassName(resizeDiv.referenceDiv);
  var element = document.getElementsByClassName(resizeDiv.changedDiv);
  
  new ResizeSensor(referElem, function(){
    element[0].style.height = referElem[0].clientHeight;
  });
}
/* -------------------- END User functions --------------------  */

$(document).ready(function () {
  const settings = {
    scrollSpy: {
      scrollOffsetY: $('.header .top').height()
    },
    datefields: {
      field: '#calendar-field',
      setting: {
        showOtherMonths: true,
        selectOtherMonths: true,
        dayNamesMin: [ "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat" ]
      }
    },
    isotope: {
			tabButtons: '.btn.all, .btn.install, .btn.repair',
			item: '.grid-item',
			layout: 'fitRows',
      cellsbyrow_height: 215,
			grid: '.grid'
		},
    resizeDiv: {
      referenceDiv: 'navbar-collapse',
      changedDiv: 'header'
    }
  };

  scrollSpyInit(settings.scrollSpy);
  datepickers(settings.datefields);
  initIsotope(settings.isotope);
  resizer(settings.resizeDiv)
  
  //initProgressBar(settings.bars);
  //headerAffixate(settings.menuDiv);
  //initContactForm(settings.contactForms);
  //scrollAnimation(settings.scroller);
  // headerAffixate(settings.menuDiv);

});
