function signupDialog (userOptions) { //6/18/26 by DW
	function getSavedValue (theValue) {
		const val = (theValue === undefined) ? "" : theValue;
		return (val);
		}
	
	var options = {
		prompt: "Choose a name and enter your email address.",
		preamble: "When you're ready, click the Send button to get a confirming email.",
		
		defaultNameValue: getSavedValue (localStorage.signupName),
		placeholderForName: "1. Choose a name",
		minNameLength: 4,
		
		defaultEmailValue: getSavedValue (localStorage.signupEmail),
		placeholderForEmail: "2. Enter your email address",
		canCreateAccountCallback: function (email, name, callback) { //6/18/26 by DW
			callback (undefined); //no error
			},
		extraLegalChars: new Array (), //6/18/26 by DW
		callback: function () {
			},
		};
	mergeOptions (userOptions, options); //6/17/26 by DW
	
	function closeDialog () {
		$(theDialog).modal ("hide"); 
		$(theDialog).on ("hidden.bs.modal", function () { //code that runs when dialog has finished being hidden
			$(theDialogContainer).remove ();
			});
		}
	function cancelDialog () {
		options.callback ("", true); 
		closeDialog ();
		}
	function okDialog () { //ok button was clicked
		var val = theNameElement.val ();
		options.callback (val, false); 
		closeDialog ();
		}
	function getCloseIcon () {
		var theIcon = $("<a href=\"#\" class=\"close\" data-dismiss=\"modal\">&times;</a>");
		$(theIcon).click (cancelDialog);
		return (theIcon);
		}
	function getPrompt () {
		var thePrompt = $("<h3>" + options.prompt + "</h3>");
		return (thePrompt);
		}
	
	function setComment (obj, theComment, flIsError) {
		obj.html (theComment);
		if (flIsError) {
			obj.addClass ("commentIsError");
			}
		else {
			obj.removeClass ("commentIsError");
			}
		}
	
	function setNameComment () {
		var name = theNameElement.val ();
		function containsIllegalCharacter (name) {
			function isLegal (ch) {
				if (options.extraLegalChars.includes (ch)) {
					return (true);
					}
				else {
					return (isAlpha (ch) || isNumeric (ch) || (ch == "_"));
					}
				}
			for (var i = 0; i < name.length; i++) {
				let ch = name [i];
				if (!isLegal (ch)) {
					return (true);
					}
				}
			return (false);
			}
		if (containsIllegalCharacter (name)) {
			setComment (theNameComment, "Character not allowed.", true);
			}
		else {
			if (name.length < options.minNameLength) {
				setComment (theNameComment, "Name must be at least " + options.minNameLength + " chars.", true); //7/10/26 by DW
				}
			else {
				isUserInDatabase (name, function (flInDatabase) {
					var comment;
					if (flInDatabase) {
						setComment (theNameComment, name + " is in use.", true);
						}
					else {
						setComment (theNameComment, name + " ok.", false);
						}
					});
				}
			}
		}
	function getNameElement () {
		var namebox = $("<input class=\"xlarge\" type=\"text\">");
		if (options.defaultNameValue.length > 0) {
			namebox.attr ("value", options.defaultNameValue);
			}
		namebox.width (175);
		namebox.attr ("placeholder", options.placeholderForName);
		namebox.attr ("spellcheck", false);
		namebox.keyup (function (ev) {
			setNameComment ();
			});
		return (namebox);
		}
	function setEmailComment () {
		var email = theEmailElement.val ();
		if (stringContains (email, "@")) {
			var domain = stringNthField (email, "@", 2);
			if (stringContains (domain, ".")) {
				isEmailInDatabase (email, function (flInDatabase) {
					var comment;
					if (flInDatabase) {
						setComment (theEmailComment, email + " in use.", true);
						}
					else {
						setComment (theEmailComment, email + " ok.", false);
						}
					});
				}
			else {
				setComment (theEmailComment, "Email address domain must contain a period.", true);
				}
			}
		else {
			theEmailComment.html ("Email address must contain an @ sign.");
			}
		}
	function getEmailElement () {
		emailbox = $("<input class=\"xlarge\" type=\"text\">");
		if (options.defaultEmailValue.length > 0) {
			emailbox.attr ("value", options.defaultEmailValue);
			}
		emailbox.width (340);
		emailbox.css ("margin-left", 7);
		emailbox.attr ("placeholder", options.placeholderForEmail);
		emailbox.attr ("spellcheck", false);
		emailbox.keyup (function (ev) {
			setEmailComment ();
			});
		return (emailbox);
		}
	function getNameComment () {
		var theComment = $("<span class=\"spComment\"></span>");
		return (theComment);
		}
	function getEmailComment () {
		var theComment = $("<span class=\"spComment\"></span>");
		theComment.css ("margin-left", 13);
		return (theComment);
		}
	function getCancelButton () {
		var theButton = $("<a href=\"#\" class=\"btn\" style=\"width: 80px; margin-left: 5px;\">Cancel</a>");
		$(theButton).click (cancelDialog);
		return (theButton);
		}
	function getSendButton () {
		var theButton = $("<a href=\"#\" class=\"btn btn-primary\" style=\"width: 80px; margin-left: 5px;\">Send</a>");
		$(theButton).click (function (ev) {
			var email = theEmailElement.val ();
			var name = theNameElement.val ();
			
			localStorage.signupEmail = email; //1/12/23 by DW
			localStorage.signupName = name; //1/12/23 by DW
			
			options.canCreateAccountCallback (email, name, function (err) { //6/18/26 by DW
				if (err) {
					alertDialog (err.message);
					}
				else {
					createNewUser (email, name, function (err, data) {
						if (err) {
							alertDialog (err.message);
							}
						else {
							alertDialog ("Please check your email.");
							console.log (data);
							}
						});
					}
				});
			
			
			closeDialog ();
			});
		return (theButton);
		}
	function getPreamble () {
		var preamble = $("<div class=\"divPreamble\">" + options.preamble + "</div>");
		return (preamble);
		}
	
	console.log ("signupDialog");
	
	var theDialogContainer = $("<div class=\"divSignupDialog\"></div>");
	var theDialog = $("<div class=\"modal hide fade\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"windowTitleLabel\" aria-hidden=\"true\"></div>");
	
	var theHeader = $("<div class=\"modal-header\"></div>");
	$(theHeader).append (getCloseIcon ());
	$(theHeader).append (getPrompt ());
	$(theDialog).append (theHeader);
	
	var theBody = $("<div class=\"modal-body\"></div>");
	$(theDialog).append (theBody);
	
	theBody.append (getPreamble ());
	
	//set up the table containing the input items and the comments
		var theTable = $("<table></table>");
		var inputRow = $("<tr></tr>");
		theTable.append (inputRow);
		
		var theNameElement = getNameElement (); 
		var nameTd = $("<td></td>");
		nameTd.append (theNameElement);
		inputRow.append (nameTd);
		
		var theEmailElement = getEmailElement (); 
		var emailTd = $("<td></td>");
		emailTd.append (theEmailElement);
		inputRow.append (emailTd);
		
		var commentRow = $("<tr></tr>");
		theTable.append (commentRow);
		
		var theNameComment = getNameComment ();
		var nameCommentTd = $("<td></td>");
		nameCommentTd.append (theNameComment);
		commentRow.append (nameCommentTd);
		
		var theEmailComment = getEmailComment ();
		var emailCommentTd = $("<td></td>");
		emailCommentTd.append (theEmailComment);
		commentRow.append (emailCommentTd);
		
		setNameComment ();
		setEmailComment ()
		
		theBody.append (theTable);
	
	var theFooter = $("<div class=\"modal-footer\"></div>");
	$(theFooter).append (getCancelButton ());
	$(theFooter).append (getSendButton ());
	$(theDialog).append (theFooter);
	
	$(theDialogContainer).append (theDialog);
	$("body").prepend (theDialogContainer);
	$(theDialog).modal ("show");
	
	$(theDialog).on ("shown", function () {
		theNameElement.focus ();
		theNameElement.select ();
		});
	$(theDialog).on ("keydown", function (ev) { 
		if (ev.which == 13) {
			okDialog ();
			}
		});
	}
