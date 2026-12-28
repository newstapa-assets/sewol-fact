	const ARCHIVE_ICONS = {
		'arrow-repeat': '<path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41zm-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9z"/><path fill-rule="evenodd" d="M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5.002 5.002 0 0 0 8 3zM3.1 9a5.002 5.002 0 0 0 8.757 2.182.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9H3.1z"/>',
		'arrow-right': '<path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>',
		'arrow-up': '<path fill-rule="evenodd" d="M8 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L7.5 2.707V14.5a.5.5 0 0 0 .5.5z"/>',
		'camera-video': '<path fill-rule="evenodd" d="M0 5a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 4.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 13H2a2 2 0 0 1-2-2V5zm11.5 5.175 3.5 1.556V4.269l-3.5 1.556v4.35zM2 4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H2z"/>',
		'file-earmark': '<path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5L14 4.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5h-2z"/>',
		folder: '<path d="M.54 3.87.5 3a2 2 0 0 1 2-2h3.672a2 2 0 0 1 1.414.586l.828.828A2 2 0 0 0 9.828 3h3.982a2 2 0 0 1 1.992 2.181l-.637 7A2 2 0 0 1 13.174 14H2.826a2 2 0 0 1-1.991-1.819l-.637-7a1.99 1.99 0 0 1 .342-1.31zM2.19 4a1 1 0 0 0-.996 1.09l.637 7a1 1 0 0 0 .995.91h10.348a1 1 0 0 0 .995-.91l.637-7A1 1 0 0 0 13.81 4H2.19zm4.69-1.707A1 1 0 0 0 6.172 2H2.5a1 1 0 0 0-1 .981l.006.139C1.72 3.042 1.95 3 2.19 3h5.396l-.707-.707z"/>',
		image: '<path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/><path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z"/>',
	};
	document.body.insertAdjacentHTML('beforeend', '<svg style="display:none" aria-hidden="true">' + Object.keys(ARCHIVE_ICONS).map(function (name) {
		return '<symbol id="ai-' + name + '" viewBox="0 0 16 16">' + ARCHIVE_ICONS[name] + '</symbol>';
	}).join('') + '</svg>');
	function archiveIconSvg(name) {
		return '<svg width="1em" height="1em" fill="currentColor" aria-hidden="true"><use href="#ai-' + name + '"/></svg>';
	}
	function archiveIcon(name, cls) {
		return '<i class="sw-icon ' + cls + '">' + archiveIconSvg(name) + '</i>';
	}
	
	$(".navbar .navbar-nav a.nav-link").click(function(e) {
		const anchor = $(this).attr('href');
		if (parseInt($(document).width()) < 960) {
			if (anchor == "/") {
				alert('PC로 보시면 시청각 타임라인 페이지도 보실 수 있습니다');	
				e.preventdefault();
			}
			
		}
		
		
	});
	
	var globalPath1 = "", globalPath2 = "", globalPath3 = "", globalPath4 = "";
	function navTitleClearly(title_, output) {
		var tempTitle = title_;
		if (output == "title") {
			if (tempTitle.indexOf('(') > -1) {
				tempTitle = tempTitle.split("(")[0];
			} else {
				tempTitle = title_;
			}
		} else if (output == "date") {
			if (tempTitle.indexOf('(') > -1) {
				tempTitle = tempTitle.split("(")[1].replace(")", "").replace(/ /gi, "").replace(/\./g, ". ");
			} else {
				tempTitle = "";
			}
		}
		return tempTitle;
	}
	window.onload = function() {	
		
		var clipboard = new ClipboardJS('[data-clipboard]');
		
		$.each(archiveDatas, function( index, value ) {
			const tempTitle_ = navTitleClearly(value.title, "title");
			const tempTitleDate_ = navTitleClearly(value.title, "date");
			var tempStandardListWrap = '<div class="row"><div class="col-sm-3 mb-5 mb-sm-0"><h4 class="pointer IamParent archiveDatasTrigger" data-id="'+value.id+'">'+tempTitle_+'</h4><p>'+tempTitleDate_+'</p></div><div class="col-sm-9"><div class="row row-cols-sm-2 row-cols-md-3">';
			var tempDate = "";
			var tempContent = ""; 
			if(typeof value.children == 'undefined') {
				if (tempTitleDate_ != "") tempContent += '<li class="nav-item"><span class="sw-nav-subtitle">'+tempTitleDate_+'</span></li>';
				tempContent += '<li class="nav-item"><a class="nav-link IamParent archiveDatasTrigger" data-id="'+value.id+'" href="javascript:;">'+tempTitle_+'</a></li>'
				tempStandardListWrap += '<div class="col mb-4"><div class="card sw-card-bordered sw-card-transition shadow-none border-0"><a class="card-body" href="javascript:;"><h5 class="card-title mb-0"></h5></a></div></div>';
			} else {
				if (tempTitleDate_ != "") tempContent += '<li class="nav-item"><span class="sw-nav-subtitle">'+tempTitleDate_+'</span></li>';
				tempContent += '<li class="nav-item "><a class="nav-link dropdown-toggle menuParentWrap IamParent archiveDatasTrigger" href="#snippetsSidebarNavFeaturesCollapse'+value.id+'" data-id="'+value.id+'" role="button" data-bs-toggle="collapse" aria-expanded="false" aria-controls="snippetsSidebarNavFeaturesCollapse'+value.id+'">'+tempTitle_+'</a>';
				tempContent += '<div id="snippetsSidebarNavFeaturesCollapse'+value.id+'" class="sw-nav-collapse collapse ">';
				$.each(value.children, function( index2, value2 ) {
					tempContent += '<a class="nav-link archiveDatasTrigger subMenu IamChild archiveDatasTrigger" data-id="'+value2.id+'" data-parentid="'+value.id+'" href="javascript:;"><span>'+value2.title+'</span></a>';
					tempStandardListWrap += '<div class="col mb-4"><div class="card sw-card-bordered sw-card-transition shadow-none"><a class="card-body IamChild archiveDatasTrigger" data-id="'+value2.id+'" data-parentid="'+value.id+'" href="javascript:;"><h5 class="card-title mb-0">'+value2.title+'</h5></a></div></div>';
				});
				tempContent += '</div>';
			}
			tempStandardListWrap += '</div></div></div><hr class="mb-5">';
				
			$("ul#navbarSettings").append(tempContent); 
			$(".standardList").append(tempStandardListWrap); 
			
		}); 
		
	} 
	
	function nl2br (str, is_xhtml) {   
		var breakTag = (is_xhtml || typeof is_xhtml === 'undefined') ? '<br />' : '<br>';    
		return (str + '').replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g, '$1'+ breakTag +'$2');
	}
	
	function doParentsData(parentId, status) {
		var index = -1;
		if (status == "update") {
			
			index = archiveDatas.findIndex(i => i.id == parentId); 
			if (index != -1) {
				$('#subWrap .subTitleWrap b').text(navTitleClearly(archiveDatas[index].title, "title"));
				$('#subWrap .subDateWrap').text(navTitleClearly(archiveDatas[index].title, "date"));
				$('#subWrap .descDateWrap').html(nl2br(archiveDatas[index].content));
				
			}	
		} else if (status == "clear") {
			$('#subWrap .subTitleWrap b').text('');
			$('#subWrap .subDateWrap').text('');
			$('#subWrap .descDateWrap').html('');
			
		}
		return index;
		
	} 
	function doParentsDataClear() {
		$('#subWrap .subTitleWrap b').text('');
		$('#subWrap .subDateWrap').text('');
		$('#subWrap .descDateWrap').html('');
		$('details.fileList').html('');
	}
	
	function fallbackCopyTextToClipboard(text) {
		  var textArea = document.createElement("textarea");
		  textArea.value = text;
		   
		  textArea.style.top = "0";
		  textArea.style.left = "0";
		  textArea.style.position = "fixed";
		
		  document.body.appendChild(textArea);
		  textArea.focus();
		  textArea.select();
		
		  try {
			var successful = document.execCommand('copy');
			var msg = successful ? 'successful' : 'unsuccessful';
			console.log('Fallback: Copying text command was ' + msg);
		  } catch (err) {
			console.error('Fallback: Oops, unable to copy', err);
		  }
		
		  document.body.removeChild(textArea);
	}
	function copyTextToClipboard(text) {
		  if (!navigator.clipboard) {
			fallbackCopyTextToClipboard(text);
			return;
		  }
		  navigator.clipboard.writeText(text).then(function() {
			console.log('Async: Copying to clipboard was successful!');
		  }, function(err) {
			console.error('Async: Could not copy text: ', err);
		  });
	}
	$(document).on('click', '#newFileLinkForDownloadTrigger', function () {
		$('#newFileLinkForDownloadTrigger').attr('disabled', true);
		
		var payload = {};
		payload["path"] = $("#newFileLinkForDownloadPath").val();
		$.ajax({
			url: '/api/archive/presign',
			data: JSON.stringify(payload),
			contentType: 'application/json',
			dataType: 'text',
			type: 'POST',
			success: function(data) {
				var obj = JSON.parse(data);
				if (obj.status) {    
					
					const presignedUrl = obj.presignedUrl;
					$('.copyUrlWrap input').val(presignedUrl); 
					
					$('#newFileLinkForDownloadTrigger').attr('disabled', false);
					$('#newFileLinkForDownloadTrigger').hide();
					$('#staticBackdrop .modal-content .copyUrlWrap').show();
				} else {
					alert(obj.msg);
				}
			}
		});
		
	});
	$('#staticBackdrop').on('shown.bs.modal', function (e) {
		$('#newFileLinkForDownloadTrigger').show();
		$('#staticBackdrop .modal-content .copyUrlWrap').hide();
		$('#newFileLinkForDownloadTrigger').attr('disabled', false);
	});
	$('#staticBackdrop').on('hidden.bs.modal', function (e) {
		$('.copyUrlWrap input').val('');
		$('#newFileLinkForDownloadTrigger').show();
		$('#staticBackdrop .modal-content .copyUrlWrap').hide();
		$('#newFileLinkForDownloadTrigger').attr('disabled', false);
	});
	
	let globalCurrentDataId = "";
	function getFileCountFromDirectory() {
		const newCurrentDataId = $('details.fileList summary[data-call="1b"]').data('id');
		const newCurrentDataPath = $('details.fileList summary[data-call="1b"]').data('path');
		if (globalCurrentDataId != newCurrentDataId) { 
			globalCurrentDataId = newCurrentDataId;
		}
		const targets = [];
		$('details.fileList li[data-fullpath]').each(function() {
			targets.push({ id: $(this).data('id'), fullpath: $(this).data('fullpath') });
		});
		if (targets.length === 0) return;
		$.ajax({
			url: '/api/archive/counts',
			data: JSON.stringify({ fullpaths: targets.map(t => t.fullpath) }),
			contentType: 'application/json',
			dataType: 'text',
			type: 'POST',
			success: function(data) {
				var obj = JSON.parse(data);
				if (!obj.status) { alert(obj.msg); return; }
				targets.forEach(function(t) {
					var results_ = obj.results[t.fullpath];
					if (results_ == null) return;
					if (t.id == 'Mp2zQcLTKI3i') results_ = 3377;
					if (t.id == 'h3m2xkmI3') results_ = 1367;
					$("span.fileCount#" + t.id).text('(' + results_ + ')');
				});
			}
		});
	}

	$(document).on('click', '.archiveDatasTrigger', function () {
		if (!$(this).hasClass('menuParentWrap1')) {
			$('.ListObjectsWrap').html('');
			$(".navbar-light .navbar-nav .nav-link.active").removeClass('active');
			$(this).addClass('active');
			doParentsDataClear();
			if ($(this).hasClass('all')) {
				globalCurrentDataId = "";
				$('#searchAppsForm').val('');
				$("#mainIndexWrap").show();
				$("#subWrap").hide(); 
				$('#searchResultsInJson').val('');
				$(".standardList").show();
				$(".searchResultsWrap").hide(); 
				
			} else { 
				let amIParent = false;
				let getParentId = $(this).data('id');
				let getMyId = getParentId;
				if ($(this).hasClass('IamChild')) {
					getParentId = $(this).data('parentid');
				}  
				let fileListWrap = "";
				$.each(archiveDatas, function( index, value ) {
					if (value.id == getParentId) {
						const parentTitle = navTitleClearly(value.title, "title");
						$("strong.fileTitle").text(parentTitle);
						$('#subWrap .subTitleWrap b').text(parentTitle);
						if(typeof value.children == 'undefined') {
							fileListWrap += '<summary>'+archiveIcon('folder', 'text-body me-1')+'<strong> '+parentTitle+'</strong></summary><ul class="sw-list-py-1 list-unstyled ps-4"><li class="getFileDataTrigger" data-call="1a" data-path="'+value.path+'" data-fullpath="'+value.path+'" data-id="'+value.id+'" data-depth="2">'+archiveIcon('folder', 'me-1')+''+parentTitle+'<span class="fileCount" id="'+value.id+'"></span></li></ul>';
						} else {
							fileListWrap += '<summary data-call="1b" data-path="'+value.path+'" data-fullpath="'+value.path+'" data-id="'+value.id+'">'+archiveIcon('folder', 'text-body me-1')+'<strong>'+parentTitle+'<span class="fileCount" id="'+value.id+'"></span></strong></summary>';
						}
						
						$('#subWrap .subDateWrap').text(navTitleClearly(value.title, "date"));
						$('#subWrap .descDateWrap').html(nl2br(value.content));
						
						
						fileListWrap += '<ul class="sw-list-py-1 list-unstyled ps-4">';
						
						$.each(value.children, function( index2, value2 ) {
							
							if(typeof value2.children == 'undefined') {
								fileListWrap += '<li class="getFileDataTrigger" data-call="2a" data-path="'+value2.path+'" data-fullpath="'+value.path+'/'+value2.path+'" data-id="'+value2.id+'" data-depth="2">'+archiveIcon('folder', 'me-1')+''+value2.title+'<span class="fileCount" id="'+value2.id+'"></span></li>';	
							} else {
								
								fileListWrap += '<li class="getFileDataTrigger" data-call="2b" data-path="'+value2.path+'" data-fullpath="'+value.path+'/'+value2.path+'" data-id="'+value2.id+'"><summary>'+archiveIcon('folder', 'text-body me-1')+''+value2.title+'<span class="fileCount" id="'+value2.id+'"></span></summary><ul class="list-unstyled ps-4">';
								$.each(value2.children, function( index3, value3 ) {
									if(typeof value3.children == 'undefined') {
										fileListWrap += '<li class="getFileDataTrigger" data-call="3a" data-path="'+value3.path+'" data-fullpath="'+value.path+'/'+value2.path+'/'+value3.path+'" data-id="'+value3.id+'" data-depth="3">'+archiveIcon('folder', 'me-1')+''+value3.title+'<span class="fileCount" id="'+value3.id+'"></span></li>';	
									} else {
										
										fileListWrap += '<li class="getFileDataTrigger" data-call="3b" data-path="'+value3.path+'" data-fullpath="'+value.path+'/'+value2.path+'/'+value3.path+'" data-id="'+value3.id+'"><summary>'+archiveIcon('folder', 'text-body me-1')+''+value3.title+'<span class="fileCount" id="'+value3.id+'"></summary><ul class="list-unstyled ps-4">';
										$.each(value3.children, function( index4, value4 ) {
											fileListWrap += '<li class="getFileDataTrigger" data-call="4a" data-path="'+value4.path+'" data-fullpath="'+value.path+'/'+value2.path+'/'+value3.path+'/'+value4.path+'" data-id="'+value4.id+'" data-depth="4">'+archiveIcon('folder', 'me-1')+''+value4.title+'<span class="fileCount" id="'+value4.id+'"></span></li>';	
										});	
										fileListWrap += '</ul></li>';
										
										
									}
									
								});	
								fileListWrap += '</ul></li>';
								
							} 
						});	
						fileListWrap += '</ul>';
						
					}
				});  
				$('details.fileList').html(fileListWrap);
				$("#subWrap").show();
				$("#mainIndexWrap").hide();
				getFileCountFromDirectory();
			}
			
		}
	});
	$(document).on('click', 'li[data-download=true]', function () {
		const fileType = $(this).data('filetype');
		const filePath = $(this).data('path');
		if (fileType == "nope") {
			alert("이 파일은 개인정보보호 처리 완료 후 공개 예정입니다.");
		} else {
			var payload = {};
			payload["path"] = filePath;
			$.ajax({
				url: '/api/archive/presign',
				data: JSON.stringify(payload),
				contentType: 'application/json',
				dataType: 'text',
				type: 'POST',
				success: function(data) {
					var obj = JSON.parse(data);
					if (obj.status) {    
						
						$.fileDownload(obj.presignedUrl).done(function () { 
							console.log('다운로드 성공'); 
						}).fail(function () { 
							
							window.open(obj.presignedUrl);
							return false;
						});
					} else {
						alert(obj.msg);
					}
				}
			});
			
			return false;
		}

	});  
	 
	$('details.fileList').on('click', '.getFileDataTrigger', function(e) { 
		e.stopPropagation();
		
		globalPath1 = "", globalPath2 = "", globalPath3 = "", globalPath4 = "";
		const currentCall = $(this).data('call');
		if (currentCall == "4a") {
			globalPath4 = $(this).data('path');
			globalPath3 = $(this).closest('[data-call=3b]').data('path');
			globalPath2 = $(this).closest('[data-call=2b]').data('path');
			globalPath1 = $('[data-call=1b]').data('path'); 
		} else if (currentCall == "3a") {
			globalPath3 = $(this).data('path');
			globalPath2 = $(this).closest('[data-call=2b]').data('path');
			globalPath1 = $('[data-call=1b]').data('path'); 
		} else if (currentCall == "2a" || currentCall == "2b") {
			globalPath2 = $(this).data('path');
			globalPath1 = $('[data-call=1b]').data('path'); 
		} else if (currentCall == "1a") {
			globalPath1 = $('[data-call=1a]').data('path'); 
		}
		$('.ListObjectsWrap').html('');
		var payload = {};
		payload["currentCall"] = currentCall;
		payload["globalPath1"] = globalPath1;
		payload["globalPath2"] = globalPath2;
		payload["globalPath3"] = globalPath3;
		payload["globalPath4"] = globalPath4;
		$.ajax({
			url: '/api/archive/list',
			data: JSON.stringify(payload),
			contentType: 'application/json',
			dataType: 'text',
			type: 'POST',
			success: function(data) {
				var obj = JSON.parse(data);
				if (obj.status) {    
					let i=0;
					if (currentCall == obj.currentCall) {
						
						
						
						$.each(obj.results, function( index, value ) { 
							let _fileName = value;
							_filetype = _fileName.split('.').pop().toLowerCase();
							_fileName = _fileName.split('/').pop().replace('.pdf', '').replace('.NOPE', '').replace(/_/gi, " ").replace(/-/gi, " ");
							let _modalWrap = 'data-download="true"';
							if (_filetype == "pdf") {
								_modalWrap = ' data-bs-toggle="modal" data-bs-target="#exampleModalFullscreen"';
							}
							
							if (currentCall == "2b") {
								const _fileNameCheck = value.replace(obj.fullPath, '');
								if (_fileNameCheck.indexOf("/") <= 0) {
									$('.ListObjectsWrap').append('<li class="pointer" data-filetype="'+_filetype+'" data-path="'+value+'" '+_modalWrap+'><i class="'+fileIcons[_filetype]+' me-1"></i> '+_fileName+'</li>');
								}
								
							} else {
								$('.ListObjectsWrap').append('<li class="pointer" data-filetype="'+_filetype+'" data-path="'+value+'" '+_modalWrap+'><i class="'+fileIcons[_filetype]+' me-1"></i> '+_fileName+'</li>');	
							}
							
						}); 
					}
				} else {
					alert(obj.msg);
				}
			}
		});
	});
	const DOC_CHUNK = 20;
	const doc = { path: '', words: [], first: 0, last: 0, lastPage: 0, seq: 0, pdfUrl: '', pdfAt: 0, hasText: false, busy: false };
	const $docModal = $('#exampleModalFullscreen');

	function docEnsureMarkup() {
		if ($docModal.find('.docText').length) return;
		$docModal.find('.modal-body').prepend(
			'<div class="docText">' +
				'<button type="button" class="btn btn-sm docGoSummary" hidden>'+archiveIcon('arrow-up', 'me-1')+'요약 보기</button>' +
				'<div class="docSummaryWrap"></div>' +
				'<div class="text-center"><button type="button" class="btn btn-outline-secondary btn-sm docPrev" hidden>이전 쪽 보기</button></div>' +
				'<div class="docPages"></div>' +
				'<div class="text-center"><button type="button" class="btn btn-outline-secondary btn-sm docNext" hidden>다음 쪽 보기</button></div>' +
				'<p class="docStatus text-center text-muted"></p>' +
			'</div>');
		$docModal.find('.modal-footer').prepend('<button type="button" class="btn btn-outline-primary me-auto docToggle" hidden>원본 PDF 보기</button>');
		$docModal.find('iframe').hide();
	}
	function docEsc(t) {
		return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
	}
	function docMark(html) {
		if (!doc.words.length) return html;
		const re = new RegExp('(' + doc.words.map(function (w) { return docEsc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'g');
		return html.replace(re, '<mark>$1</mark>');
	}
	function docSummaryHtml(m) {
		if (!m || !m.summary) return '';
		const meta = [m.doctype && m.doctype.length ? m.doctype[m.doctype.length - 1] : '', m.date ? m.date.replace(/-/g, '. ') + '.' : ''].filter(Boolean).join(' · ');
		let h = '<details class="docSummary" open><summary><span class="docSummaryBadge">요약</span></summary>' +
			'<div class="docSummaryBody">';
		if (meta) h += '<p class="docSummaryMeta">' + docEsc(meta) + '</p>';
		h += '<p>' + docEsc(m.summary) + '</p>';
		if (m.points && m.points.length) h += '<ul>' + m.points.map(function (t) { return '<li>' + docEsc(t) + '</li>'; }).join('') + '</ul>';
		return h + '</div></details>';
	}
	function docSummaryButton() {
		const sum = $docModal.find('.docSummary')[0];
		const body = $docModal.find('.modal-body')[0];
		const show = Boolean(sum && doc.words.length && $docModal.find('.docText').is(':visible') &&
			sum.getBoundingClientRect().bottom < body.getBoundingClientRect().top + 8);
		$docModal.find('.docGoSummary').prop('hidden', !show);
	}
	function docPageHtml(p) {
		let h = '<section class="docPage" data-page="' + p.page + '">' +
			'<div class="docPageHead"><span>' + p.page + ' / ' + doc.lastPage + '쪽</span>' +
			'<button type="button" class="btn btn-link btn-sm p-0 docPagePdf" data-page="' + p.page + '">이 쪽 원본 보기</button></div>';
		if (p.image) h += '<p class="docImage">'+archiveIcon('image', 'me-1')+'[이미지 · 원본 확인 요망]</p>';
		if (p.text.trim()) h += '<div class="docPageText">' + docMark(docEsc(p.text)) + '</div>';
		else if (!p.image) h += '<p class="docImage">'+archiveIcon('file-earmark', 'me-1')+'[글자를 읽지 못한 쪽 · 원본 확인 요망]</p>';
		return h + '</section>';
	}
	function docButtons() {
		$docModal.find('.docPrev').prop('hidden', !(doc.first > 1));
		$docModal.find('.docNext').prop('hidden', !(doc.last < doc.lastPage));
	}
	function docScrollTo(page) {
		const el = $docModal.find('.docPage[data-page="' + page + '"]')[0];
		if (el) el.scrollIntoView({ block: 'start' });
		docSummaryButton();
	}
	function docLoad(params, place, then) {
		const seq = doc.seq;
		doc.busy = true;
		$docModal.find('.docStatus').text('불러오는 중…');
		$.ajax({
			url: '/api/archive/text',
			type: 'POST',
			contentType: 'application/json',
			dataType: 'json',
			data: JSON.stringify($.extend({ path: doc.path }, params)),
			success: function (obj) {
				if (seq !== doc.seq) return;
				doc.busy = false;
				$docModal.find('.docStatus').text('');
				if (!obj.status || !obj.pages.length) {
					if (place === 'replace') docShowPdf();
					return;
				}
				doc.hasText = true;
				doc.lastPage = obj.lastPage;
				const html = obj.pages.map(docPageHtml).join('');
				const $pages = $docModal.find('.docPages');
				const body = $docModal.find('.modal-body')[0];
				if (obj.summary !== undefined && params.start == null) $docModal.find('.docSummaryWrap').html(docSummaryHtml(obj.summary));
				if (place === 'append') {
					$pages.append(html);
				} else if (place === 'prepend') {
					const before = body.scrollHeight;
					$pages.prepend(html);
					body.scrollTop += body.scrollHeight - before;
				} else {
					$pages.html(html);
					body.scrollTop = 0;
				}
				const firstP = obj.pages[0].page, lastP = obj.pages[obj.pages.length - 1].page;
				if (place !== 'append') doc.first = firstP;
				if (place !== 'prepend') doc.last = lastP;
				if (place === 'replace') { doc.first = firstP; doc.last = lastP; }
				$docModal.find('.docToggle').prop('hidden', false);
				docButtons();
				if (then) then(obj);
			},
			error: function () {
				if (seq !== doc.seq) return;
				doc.busy = false;
				$docModal.find('.docStatus').text('');
				if (place === 'replace') docShowPdf();
				else $docModal.find('.docStatus').text('불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
			}
		});
	}
	function docShowText() {
		$docModal.find('iframe').hide();
		$docModal.find('.docText').show();
		$docModal.find('.docToggle').text('원본 PDF 보기');
	}
	function docShowPdf(page) {
		const seq = doc.seq;
		$docModal.find('.docText').hide();
		$docModal.find('iframe').show();
		$docModal.find('.docToggle').text('텍스트로 보기').prop('hidden', !doc.hasText);
		const go = function () {
			const $f = $docModal.find('iframe');
			$f.attr('src', 'about:blank');
			setTimeout(function () { if (seq === doc.seq) $f.attr('src', doc.pdfUrl + (page ? '#page=' + page : '')); }, 0);
		};
		if (doc.pdfUrl && Date.now() - doc.pdfAt < 9 * 60 * 1000) return go();
		$.ajax({
			url: '/api/archive/presign',
			data: JSON.stringify({ path: doc.path }),
			contentType: 'application/json',
			dataType: 'text',
			type: 'POST',
			success: function (data) {
				if (seq !== doc.seq) return;
				const obj = JSON.parse(data);
				if (obj.status) {
					doc.pdfUrl = obj.presignedUrl;
					doc.pdfAt = Date.now();
					go();
				} else {
					alert(obj.msg || obj.message);
				}
			}
		});
	}

	$docModal.on('shown.bs.modal', function (e) {
		docEnsureMarkup();
		const $t = $(e.relatedTarget);
		const filePath = String($t.attr('data-path') || '');
		$("#newFileLinkForDownloadPath").val(filePath);
		$('h5#exampleModalFullscreenLabel').text($t.text());

		doc.seq++;
		$.extend(doc, { path: filePath, first: 0, last: 0, lastPage: 0, pdfUrl: '', pdfAt: 0, hasText: false, busy: false });
		doc.words = [];
		if ($t.closest('.searchResultsListObjectsWrap').length && searchLastWord) {
			doc.words = searchLastWord.normalize('NFC').replace(/^(영상|자막|장면|받아쓰기|사진|문서|PDF)\s*[:：]\s*/, '').split(/\s+/).filter(function (w) { return w.length >= 2; });
		}
		$docModal.find('.docPages, .docSummaryWrap').html('');
		$docModal.find('.docPrev, .docNext, .docToggle, .docGoSummary').prop('hidden', true);
		docShowText();

		if (!/\.pdf$/i.test(filePath)) return docShowPdf();
		docLoad({ q: doc.words.join(' ') }, 'replace', function (obj) {
			const hit = obj.hitPage;
			if (!hit || hit <= 1) return;
			if (hit <= doc.last) return docScrollTo(hit);
			docLoad({ start: Math.max(1, hit - 1) }, 'replace', function () { docScrollTo(hit); });
		});
	});
	$docModal.on('hidden.bs.modal', function (e) {
		doc.seq++;
		$("#newFileLinkForDownloadPath").val('');
		$('h5#exampleModalFullscreenLabel').text('');
		$docModal.find('iframe').attr('src', '');
		$docModal.find('.docPages').html('');
	});
	$(document).on('click', '#exampleModalFullscreen .docToggle', function () {
		if ($docModal.find('.docText').is(':visible')) docShowPdf(); else docShowText();
	});
	$(document).on('click', '#exampleModalFullscreen .docShowPdf', function () { docShowPdf(); });
	$(document).on('click', '#exampleModalFullscreen .docGoSummary', function () {
		const sum = $docModal.find('.docSummary')[0];
		const body = $docModal.find('.modal-body')[0];
		if (sum) { sum.open = true; body.scrollTo({ top: body.scrollTop + sum.getBoundingClientRect().top - body.getBoundingClientRect().top - 12 }); }
		$docModal.find('.docGoSummary').prop('hidden', true);
	});
	$(document).on('click', '#exampleModalFullscreen .docPagePdf', function () { docShowPdf($(this).data('page')); });
	$(document).on('click', '#exampleModalFullscreen .docNext', function () {
		if (!doc.busy) docLoad({ start: doc.last + 1 }, 'append');
	});
	$(document).on('click', '#exampleModalFullscreen .docPrev', function () {
		if (!doc.busy) docLoad({ start: Math.max(1, doc.first - DOC_CHUNK), end: doc.first }, 'prepend');
	});
	$docModal.find('.modal-body').on('scroll', function () {
		docSummaryButton();
		if (doc.busy || !doc.hasText || doc.last >= doc.lastPage || !$docModal.find('.docText').is(':visible')) return;
		if (this.scrollTop + this.clientHeight > this.scrollHeight - 600) docLoad({ start: doc.last + 1 }, 'append');
	});
	function getTheTitle(pathName) {
		let results = pathName;
		var index = archiveDatas.findIndex(i => i.path == pathName); 
		if (index != -1) {
			results = navTitleClearly(archiveDatas[index].title, "title");
		}
		return results;
	}
	$(document).on('click', '.getSearchFileDataTrigger', function () {
		globalPath1 = "", globalPath2 = "", globalPath3 = "", globalPath4 = "";
		
		globalPath1 = typeof $(this).data('path1') != 'undefined' ? $(this).data('path1') : "";
		globalPath2 = typeof $(this).data('path2') != 'undefined' ? $(this).data('path2') : "";
		globalPath3 = typeof $(this).data('path3') != 'undefined' ? $(this).data('path3') : "";
		globalPath4 = typeof $(this).data('path4') != 'undefined' ? $(this).data('path4') : "";
		
		
		$('.searchResultsListObjectsWrap').html(''); 
		
		let fullPath = "데이터 아카이빙/";
		var results = "";
		var obj = JSON.parse($('#searchResultsInJson').val()); 
		if (globalPath1.length > 0) {
			results = obj[globalPath1];
			fullPath = '데이터 아카이빙/'+globalPath1+'/';
		}
		if (globalPath2.length > 0) {
			results = obj[globalPath1][globalPath2];
			fullPath = '데이터 아카이빙/'+globalPath1+'/'+globalPath2+'/';
		}
		if (globalPath3.length > 0) {
			results = obj[globalPath1][globalPath2][globalPath3];
			fullPath = '데이터 아카이빙/'+globalPath1+'/'+globalPath2+'/'+globalPath3+'/';
		}
		if (globalPath4.length > 0) {
			results = obj[globalPath1][globalPath2][globalPath3][globalPath4];
			fullPath = '데이터 아카이빙/'+globalPath1+'/'+globalPath2+'/'+globalPath3+'/'+globalPath4+'/';
		}
		 
		$.each(results, function( key, row ) {	
			if ($.type(row) == "string") { 
				_filetype = row.split('.').pop().toLowerCase();
				_fileName = row.split('/').pop().replace('.pdf', '').replace(/_/gi, " ").replace(/-/gi, " ");
				let _modalWrap = "";
				if (_filetype == "pdf") _modalWrap = 'data-path="'+fullPath+row+'" data-bs-toggle="modal" data-bs-target="#exampleModalFullscreen"';
				$('.searchResultsListObjectsWrap').append('<li class="pointer" '+_modalWrap+'><i class="'+fileIcons[_filetype]+' me-1"></i> '+_fileName+'</li>');
			}
		});		
			
			
			
			
	});
	const SEARCH_DEBOUNCE_MS = 300;
	const SEARCH_COMPOSING_MS = 600;
	const SEARCH_MIN_LENGTH  = 2;
	
	let searchTimer   = null;
	let searchXHR     = null;
	let searchSeq     = 0;
	let searchLastWord = "";
	let isComposing   = false;
	
	const VIDEO_SHOW = 10;
	let videoHits = [];
	function videoEnsureMarkup() {
		if (!$('.searchResultsWrap .videoResults').length) $('.searchResultsWrap').prepend('<div class="col-12 videoResults mb-4" hidden></div>');
		if (!$('#videoSubModal').length) {
			$('body').append(
				'<div class="modal fade" id="videoSubModal" tabindex="-1" aria-hidden="true"><div class="modal-dialog modal-xl modal-dialog-centered"><div class="modal-content">' +
				'<div class="modal-header"><h5 class="modal-title h5"></h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>' +
				'<div class="modal-body p-0 bg-black"><video controls playsinline preload="metadata" style="width:100%;max-height:75vh;display:block"></video></div>' +
				'<div class="modal-footer"><small class="text-muted me-auto videoSubNote"></small><button type="button" class="btn btn-secondary" data-bs-dismiss="modal">닫기</button></div>' +
				'</div></div></div>');
			$('#videoSubModal').on('hidden.bs.modal', function () { const v = $(this).find('video')[0]; v.pause(); v.removeAttribute('src'); v.load(); });
		}
	}
	function videoTime(x) {
		if (x.abs_time) return x.abs_time.slice(11, 19);
		const t = Math.floor(x.start_s || 0);
		return '영상 ' + Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
	}
	function videoSource(x) {
		return docEsc(String(x.folder || '').replace(/^\d+_/, '').replace(/_/g, ' ')) + ' · ' + docEsc(x.title || '');
	}
	function renderVideoResults(obj, showAll) {
		const $w = $('.searchResultsWrap .videoResults');
		if (!obj.results.length) { $w.prop('hidden', true).html(''); return; }
		const list = showAll ? obj.results : obj.results.slice(0, VIDEO_SHOW);
		let h = '<h5 class="mb-2">'+archiveIcon('camera-video', 'me-1')+'영상 공식 녹취 자막 <span class="fileCount">(' + obj.total.toLocaleString('en-US') + (obj.truncated ? '+' : '') + ')</span></h5>' +
			'<p class="small text-muted mb-2">119·122·관제(VTS)·무전 등 공식 녹취록 자막입니다. 실제 시각 순이며, 누르면 그 장면부터 재생합니다.</p><ul class="list-unstyled videoHitList">';
		list.forEach(function (x, i) {
			h += '<li class="videoHit' + (x.play ? ' pointer' : '') + '" data-i="' + i + '">' +
				'<span class="videoHitTime">' + videoTime(x) + '</span>' +
				'<span class="videoHitBody"><span class="videoHitSrc">' + videoSource(x) + (x.also.length ? ' <span class="text-muted">(같은 교신이 다른 영상 ' + x.also.length + '곳에도)</span>' : '') + '</span>' +
				'<span class="videoHitText">' + x.snippet + '</span></span></li>';
		});
		h += '</ul>';
		if (!showAll && obj.results.length > VIDEO_SHOW) h += '<button type="button" class="btn btn-outline-secondary btn-sm videoMore">' + (obj.results.length - VIDEO_SHOW) + '건 더 보기</button>';
		$w.html(h).prop('hidden', false);
	}
	let videoLast = null;
	function runVideoSearch(searchWord, seq) {
		videoEnsureMarkup();
		$('.searchResultsWrap .videoResults').prop('hidden', true).html('');
		$.ajax({
			url: '/api/video/search',
			type: 'POST',
			contentType: 'application/json',
			dataType: 'json',
			data: JSON.stringify({ search_word: searchWord }),
			success: function (obj) {
				if (seq !== searchSeq || !obj.status || !obj.enabled) return;
				videoLast = obj;
				videoHits = obj.results;
				renderVideoResults(obj, false);
			}
		});
	}
	$(document).on('click', '.videoResults .videoMore', function () { if (videoLast) renderVideoResults(videoLast, true); });
	$(document).on('click', '.videoResults .videoHit', function () {
		const x = videoHits[$(this).data('i')];
		if (!x || !x.play) return;
		const $m = $('#videoSubModal');
		$m.find('.modal-title').text(videoTime(x) + ' · ' + String(x.folder || '').replace(/^\d+_/, '').replace(/_/g, ' '));
		$m.find('.videoSubNote').text('공식 녹취 자막 구간부터 재생합니다.');
		$.ajax({
			url: '/api/timeline/video-url',
			type: 'POST',
			contentType: 'application/json',
			dataType: 'json',
			data: JSON.stringify(x.play),
			success: function (obj) {
				if (!obj.status) { alert(obj.msg || '영상을 열지 못했습니다.'); return; }
				$m.find('video').attr('src', obj.presignedUrl + '#t=' + Math.max(0, Math.floor(x.start_s || 0)));
				bootstrap.Modal.getOrCreateInstance($m[0]).show();
			}
		});
	});

	function countSearchFiles(node) {
		if (typeof node === 'string') return 1;
		let n = 0;
		$.each(node, function(k, v) { n += countSearchFiles(v); });
		return n;
	}
	function searchFileCount(node) {
		return '<span class="fileCount">(' + countSearchFiles(node).toLocaleString('en-US') + ')</span>';
	}

	function renderSearchResults(obj) {
		let fileListWrap = "";
		fileListWrap += '<summary data-path="" data-id=""></summary>';
		$.each(obj.results, function(key, row) {
			fileListWrap += '<summary data-path="'+key+'" data-depth="1">'+archiveIcon('folder', 'text-body me-1')+'<strong> '+getTheTitle(key)+searchFileCount(row)+'</strong></summary>';
			fileListWrap += '<ul class="sw-list-py-1 list-unstyled ps-4">';
			$.each(row, function( key2, row2 ) {
				if (typeof row2 === 'string') return;
				fileListWrap += '<li class="getSearchFileDataTrigger" data-path1="'+key+'" data-path2="'+key2+'" data-depth="2">'+archiveIcon('folder', 'me-1')+' '+getTheTitle(key2)+searchFileCount(row2)+'</li>';
				fileListWrap += '<ul class="sw-list-py-1 list-unstyled ps-4">';
				$.each(row2, function( key3, row3 ) {
					if (isNaN(key3)) {
						fileListWrap += '<li class="getSearchFileDataTrigger" data-path1="'+key+'" data-path2="'+key2+'" data-path3="'+key3+'" data-depth="3">'+archiveIcon('folder', 'me-1')+' '+getTheTitle(key3)+searchFileCount(row3)+'</li>';
						fileListWrap += '<ul class="sw-list-py-1 list-unstyled ps-4">';
						$.each(row3, function( key4, row4 ) {
							if (isNaN(key4)) fileListWrap += '<li class="getSearchFileDataTrigger" data-path1="'+key+'" data-path2="'+key2+'" data-path3="'+key3+'" data-path4="'+key4+'" data-depth="4">'+archiveIcon('folder', 'me-1')+' '+getTheTitle(key4)+searchFileCount(row4)+'</li>';
						});
						fileListWrap += '</ul>';
					}
				});
				fileListWrap += '</ul>';
			});
			fileListWrap += '</ul>';
		});
		$("details.searchResultsfileList").html(fileListWrap);
	}
	
	function setSearchLoading(on) {
		const $btn  = $('#searchSubmitBtn');
		const $icon = $('#searchSubmitIcon');
		if (on) {
			$btn.prop('disabled', true).attr('aria-busy', 'true');
			$icon.attr('class', 'sw-icon icon-spin').html(archiveIconSvg('arrow-repeat'));
		} else {
			$btn.prop('disabled', false).removeAttr('aria-busy');
			$icon.attr('class', 'sw-icon').html(archiveIconSvg('arrow-right'));
		}
	}

	function resetSearchView() {
		$('.videoResults').prop('hidden', true).html('');
		$('#searchResultsInJson').val('');
		$('.searchResultsListObjectsWrap').html('');
		$(".searchResultsWrap").hide();
		$(".standardList").show();
	}
	
	function runArchiveSearch(searchWord) {
		if (searchWord === searchLastWord) return;
		searchLastWord = searchWord;
	
		if (searchXHR) { searchXHR.abort(); searchXHR = null; }
	
		const mySeq = ++searchSeq;
		runVideoSearch(searchWord, mySeq);
	
		$('.searchResultsListObjectsWrap').html('');
		$('#searchResultsInJson').val('');
		$(".standardList").hide();
		$(".searchResultsWrap").show();
		$("details.searchResultsfileList").html('<summary class="text-muted">검색 중…</summary>');
		setSearchLoading(true);
	
		var payload = {};
		payload["page"] = 0;
		payload["search_word"] = searchWord;
	
		searchXHR = $.ajax({
			url: '/api/archive/search',
			data: JSON.stringify(payload),
			contentType: 'application/json',
			dataType: 'text',
			type: 'POST',
			success: function(data) {
				if (mySeq !== searchSeq) return;
				let obj;
				try { obj = JSON.parse(data); }
				catch (e) {
					$("details.searchResultsfileList").html('<summary class="text-muted">검색 결과를 불러오지 못했습니다.</summary>');
					return;
				}
				console.log(JSON.stringify(obj));
				if (obj.status) {
					$('#searchResultsInJson').val(JSON.stringify(obj.results));
					renderSearchResults(obj);
				} else {
					$("details.searchResultsfileList").html('<summary class="text-muted">'+(obj.msg || '검색 결과가 없습니다.')+'</summary>');
				}
			},
			error: function(xhr, status) {
				if (status === 'abort' || mySeq !== searchSeq) return;
				$("details.searchResultsfileList").html('<summary class="text-muted">일시적인 오류입니다. 잠시 후 다시 시도해 주세요.</summary>');
			},
			complete: function() {
				if (mySeq !== searchSeq) return;
				searchXHR = null;
				setSearchLoading(false);
			}
		});
	}
	
	function scheduleArchiveSearch(immediate) {
		clearTimeout(searchTimer);
	
		const searchWord = $("input#searchAppsForm").val().trim();
	
		if (searchWord.length < SEARCH_MIN_LENGTH) {
			if (searchXHR) { searchXHR.abort(); searchXHR = null; }
			searchSeq++;
			searchLastWord = "";
			setSearchLoading(false);
			resetSearchView();
			return;
		}
	
		if (immediate) {
			runArchiveSearch(searchWord);
		} else {
			const delay = isComposing ? SEARCH_COMPOSING_MS : SEARCH_DEBOUNCE_MS;
			searchTimer = setTimeout(function() { runArchiveSearch(searchWord); }, delay);
		}
	}
	
	$("input#searchAppsForm")
		.on('compositionstart', function() { isComposing = true; })
		.on('compositionend', function() {
			isComposing = false;
			scheduleArchiveSearch(false);
		})
		.on('input', function() {
			scheduleArchiveSearch(false);
		})
		.on('keydown', function(e) {
			if (e.key === 'Enter') {
				e.preventDefault();
				clearTimeout(searchTimer);
				scheduleArchiveSearch(true);
			}
		});
	function downloadPDF() {
		const path = $(this).data('path');
		const filename_ = $(this).data('filename');
		alert(path);
		alert(filename_);
	} 
	 
		(function() { 
	  
		  new Typed('.js-text-animation', {
		    strings: ["9년 동안의 취재", "10,391건의 문서와 동영상, 음성 파일", "127GB 분량의 기록물 데이터", "진상규명 관련 공식 기록물들"],
		    typeSpeed: 60, loop: true, backSpeed: 100, backDelay: 1700
		  })
		})()
