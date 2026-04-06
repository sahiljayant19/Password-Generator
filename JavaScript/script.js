const password_box = document.getElementById("passwordBox")
const pass_range_status = document.querySelectorAll(".pass-status")
const mix_password_string = "X'F=!5K(%cDlU2+Gd{GWHW.CR]Ks,#Xf9jDb3k&@3@swPv98)T$uvE9XJKkd&PyZP5g&XjHKko;V}D]zFdVesU;Q(Lz].2ENJu#@"
const numeric_password_string = "93661076547029077536004134289956155559635354845360"
const specialChar_string = "${&;]_}+#!{%$#%{%@.}.}}~;+}=&#%&[[~=##%},}(',=_$${"
const upperCase_string = "NIUZCAKSSVZYYSOLXEIMCVDJCWQVVIIZPHTPHFBCYKOPHFSJYN"
const lowerCase_string = "zcwxdugwentkudsvtlorfdxotbexzkgenrtevhtinzqhtzezrm"
const upperLower_string = "uWdSSqcwUCgOtWVCuzupOSAfiJkeocLYabBdzhGXOKcxEEhTPM"
const upperNumeric_string = "APD5I8M08KI91BBKNE3N9W61Z0U2Q96S5Z7Q9JK9JC4JAYO1W3"
const upperSpecialChar_string = "DZ{%NX-W!.{)Q=K()]OO$PBN^_JUPVMK@'RIA=~+'.LG},&_KU"
const lowerNumeric_string = "whv9flxfv443e9w8552xqhcpj19oh7if3adl81lrnlc2hxeo81"
const lowerSpecialChar_string = "($v]wubp@d[u}%'fac&qkt$!$=ed'-$mf=yles${q)hhgu(m@)"
const numericSpecialChar_string = ";20_[,!^#}'@}[#@537&479)'].@8~&_()7&%(@(649;(,,^9)"
const upperLowerNumeric = "UHluBST2134G79k2yFvpmMJpRZWYqj8zqopfAahnzUB3pHcttL"
const upperNumericSpecial = "^.XZ{CN_BIK6F8#4.#N$[2W]@2!E{$]QM@7T##@2L(D#'.Q6=."
const upperLowerSpecial = ")X$UrQT^n%i-~zVTwUKp[h)uWstv.q.ZIKiQhfZM;SmWlLo_PV"
const lowerNumericSpecial = "}!i[6'7rgxfyo7;1h,1_%~aapyp-f_g1zy;sf^iy5n9'48ve;j"
const rangeSlider = document.getElementById("rangeSlider");
const sliderValue = document.getElementById("sliderValue");
const copyButton = document.getElementById("copyButton");
const checkBoxes = document.querySelectorAll(".checkBX")

Array.from(checkBoxes).forEach((checkbox) => {
    if (checkbox.value == 4) {
        return;
    }
    checkbox.checked = true;
})

//----------------------------------------------------
class Password {
    generatePassword(range, password_string) {
        let random_charArr = []
        let i = 0
        for (let _ of password_string) {
            let index = Math.floor(Math.random() * 50)
            let random_char = password_string[index]
            random_charArr.push(random_char)
            i++;
            if (i == range) {
                break;
            }
        }
        let finalPassword = random_charArr.join('')
        password_box.firstElementChild.textContent = finalPassword
    }
}

function showPasswordRangeStatus() {
    let allStatus = Array.from(pass_range_status)
    allStatus.forEach((element) => {
        if (rangeSlider.value >= 12) {
            element.textContent = "Very Strong"
            element.style.background = "rgb(44, 101, 199)"
        }
        else if (rangeSlider.value > 9 && rangeSlider.value <= 11) {
            element.textContent = "Strong"
            element.style.background = "#43ed9c"
        }
        else if (rangeSlider.value > 7 && rangeSlider.value < 10) {
            element.textContent = "Good"
            element.style.background = "darkorange"
        }
        else if (rangeSlider.value > 4 && rangeSlider.value < 8) {
            element.textContent = "Weak"
            element.style.background = "crimson"
        }
        else {
            element.textContent = "Very Weak"
            element.style.background = "crimson"
        }
    })
    const value = rangeSlider.value; // for display the current value of password length
    sliderValue.textContent = value;
}

function takePasswordRange() { // direct connection from the html button.
    const range = rangeSlider.value;
    if (range == 0) {
        return;
    }
    const controler = new Password()
    if (checkBoxes[0].checked && checkBoxes[1].checked && checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, mix_password_string)
    }
    else if (checkBoxes[0].checked && !checkBoxes[1].checked && !checkBoxes[2].checked && !checkBoxes[3].checked) {
        controler.generatePassword(range, upperCase_string)
    }
    else if (!checkBoxes[0].checked && checkBoxes[1].checked && !checkBoxes[2].checked && !checkBoxes[3].checked) {
        controler.generatePassword(range, lowerCase_string)
    }
    else if (!checkBoxes[0].checked && !checkBoxes[1].checked && checkBoxes[2].checked && !checkBoxes[3].checked) {
        controler.generatePassword(range, numeric_password_string)
    }
    else if (!checkBoxes[0].checked && !checkBoxes[1].checked && !checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, specialChar_string)
    }
    // double checked for UpperCase-----
    else if (checkBoxes[0].checked && checkBoxes[1].checked && !checkBoxes[2].checked && !checkBoxes[3].checked) {
        controler.generatePassword(range, upperLower_string)
    }
    else if (checkBoxes[0].checked && !checkBoxes[1].checked && checkBoxes[2].checked && !checkBoxes[3].checked) {
        controler.generatePassword(range, upperNumeric_string)
    }
    else if (checkBoxes[0].checked && !checkBoxes[1].checked && !checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, upperSpecialChar_string)
    }
    // Double checked for LowerCase-----
    else if (!checkBoxes[0].checked && checkBoxes[1].checked && checkBoxes[2].checked && !checkBoxes[3].checked) {
        controler.generatePassword(range, lowerNumeric_string)
    }
    else if (!checkBoxes[0].checked && checkBoxes[1].checked && !checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, lowerSpecialChar_string)
    }
    // Double checked for Numeric-----
    else if (!checkBoxes[0].checked && !checkBoxes[1].checked && checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, numericSpecialChar_string)
    }
    // Triple checked for UpperCase----
    else if (checkBoxes[0].checked && checkBoxes[1].checked && checkBoxes[2].checked && !checkBoxes[3].checked) {
        controler.generatePassword(range, upperLowerNumeric)
    }
    else if (checkBoxes[0].checked && !checkBoxes[1].checked && checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, upperNumericSpecial)
    }
    else if (checkBoxes[0].checked && checkBoxes[1].checked && !checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, upperLowerSpecial)
    }
    // Triple checked for LowerCase
    else if (!checkBoxes[0].checked && checkBoxes[1].checked && checkBoxes[2].checked && checkBoxes[3].checked) {
        controler.generatePassword(range, lowerNumericSpecial)
    }

}

function toggleClasses() {
    let hideStatus = document.getElementById("passStatus")
    let showStatus = document.getElementById("ps2")
    if (window.innerWidth < 650) {
        hideStatus.style.display = "none"
        showStatus.style.display = "flex"
    }
    else {
        hideStatus.style.display = "flex"
        showStatus.style.display = "none"
    }
}

function setCopyButtonProperty(text, transition, opacity) {
    copyButton.innerHTML = text;
    copyButton.style.transition = transition;
    copyButton.style.opacity = opacity;
}

function CopyPassword() { // This function is for copy password in the user's clipboard from the copy button
    const password = document.getElementById("storePassword").textContent;
    const textArea = document.createElement("textarea");
    if (password != "") {
        setCopyButtonProperty("Copied!", "opacity 0.3s ease-in", ".8");
        setTimeout(() => {
            setCopyButtonProperty("Copy", "opacity 0.3s ease-out", "1");
        }, 1000);
    }
    textArea.value = password;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
}

copyButton.addEventListener("click", CopyPassword);// EventListener
rangeSlider.addEventListener("input", showPasswordRangeStatus);// show the status of password (very strong, weak...)

window.addEventListener("resize", toggleClasses);