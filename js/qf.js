	
	$('#accordionQFBasics').on('hidden.bs.collapse', function (e) {   
		const _id = $(e.target).attr('id').replace('collapseBasics_', ''); 
		console.log("hidden");
		console.log(_id);
		$('#collapseBasics_'+_id+' .accordion-body-wrap').html('<center><i class="sw-ic swf-spin qfLoading"><svg width="1em" height="1em" viewBox="0 0 1000 1000" fill="currentColor" aria-hidden="true"><path d="M594 94q0 28-16 52q-16 24-42 34.5q-26 10.5-54 5q-28-5.5-48-25.5q-20-20-26-48q-6-28 5-54q11-26 35-42q24-16 52-16q39 0 66.5 27.5q27.5 27.5 27.5 66.5zM594 906q0 29-16 52.5q-16 23.5-42 34.5q-26 11-54 5.5q-28-5.5-48-26q-20-20.5-26-48q-6-27.5 5-54q11-26.5 35-42.5q24-16 52-15q39 0 66.5 27q27.5 27 27.5 66zM0 500q0-28 16-52q16-24 42-35q26-11 54-5q28 6 48 26q20 20 25.5 48q5.5 28-5 54q-10.5 26-34.5 42q-24 16-52 16q-39 0-66.5-27.5q-27.5-27.5-27.5-66.5zM1000 500q0 28-16 52q-16 24-42 35q-26 11-54 5q-28-6-48-26q-20-20-25.5-48q-5.5-28 5.5-54q11-26 34.5-42q23.5-16 51.5-16q39 0 66.5 27.5q27.5 27.5 27.5 66.5zM146 854q-27-28-27-67q0-39 27.5-66q27.5-27 66.5-27q39 0 66.5 27q27.5 27 27.5 66q0 39-27.5 66.5q-27.5 27.5-66.5 27.5q-39 0-67-27zM279 279q-20 20-48 25.5q-28 5.5-54-5q-26-10.5-42-34.5q-16-24-16-52.5q0-28.5 16-52q16-23.5 42-34.5q26-11 54-5.5q28 5.5 48 25.5q27 28 27 67q0 39-27 66zM721 721q20-20 48-25.5q28-5.5 54 5.5q26 11 42 34.5q16 23.5 16 52q0 28.5-16 52q-16 23.5-42 34.5q-26 11-54 5.5q-28-5.5-48-25.5q-27-28-27-67q0-39 27-66z"/></svg></i></center>');
	});
	$('#accordionQFBasics').on('shown.bs.collapse', function (e) { 
		const _id = $(e.target).attr('id').replace('collapseBasics_', '');  
		
		$([document.documentElement, document.body]).animate({
			scrollTop: $("#headingBasics_"+_id).offset().top
		}, 1000);  
		
		var payload = {};
		payload["_id"] = _id;
		$.ajax({
			url: '/api/qf/content',
			data: JSON.stringify(payload),
			contentType: 'application/json',
			dataType: 'text',
			type: 'POST',
			success: function(data) {
				var obj = JSON.parse(data);
				if (obj.status) {    
					$('#collapseBasics_'+_id+' .accordion-body-wrap .qfLoading').hide();
					$('#collapseBasics_'+_id+' .accordion-body-wrap').html(obj.content); 
				} else {
					
					swal(obj.msg, { buttons: [false, "확인"], });
				}
			}
		});
		  
	});


	$(document).on("click", '#askAndContactUs', function() {
		
		const contactUsName = $("[name=contactUsName]").val(); 
		const contactUsEmail = $("[name=contactUsEmail]").val(); 
		const contactUsSources = $("[name=contactUsSources]").val(); 
		const contactUsContent = $("[name=contactUsContent]").val(); 
		
		var payload = {};
		payload["contactUsName"] = contactUsName;
		payload["contactUsEmail"] = contactUsEmail;
		payload["contactUsSources"] = contactUsSources;
		payload["contactUsContent"] = contactUsContent;
		payload["modalPrivacyAgreement"] = $("#modalPrivacyAgreement").is(':checked') ? true : false ;
		
		$.ajax({
			url: '/api/contact',
			data: JSON.stringify(payload),
			contentType: 'application/json',
			dataType: 'text',
			type: 'POST',
			success: function(data) {
				var obj = JSON.parse(data);
				if (obj.status) {    
					$('#contactUsModal').modal('hide');
					$("[name=contactUsName]").val(''); 
					$("[name=contactUsEmail]").val(''); 
					$("[name=contactUsSources]").val(''); 
					$("[name=contactUsContent]").val(''); 
					$("#modalPrivacyAgreement").prop( "checked", false );
					swal("팩트체크가 끝나는대로 이메일로 결과를 통지해 드립니다.", { buttons: [false, "확인"], });
				} else {
					
					swal(obj.msg, { buttons: [false, "확인"], });
				}
			}
		});
		
		
	});
