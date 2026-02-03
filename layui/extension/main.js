String.prototype.replaceAll = function (s1, s2) {
    return this.replace(new RegExp(s1, "gm"), s2);
}
layui.define('jquery', function (exports) {

    var $ = layui.$;

    var fn = this;

    fn.GetUrl = function (url) {
        var curwwwPath = window.document.location.href;
        var pathName = window.document.location.pathname;
        var pos = curwwwPath.indexOf(pathName);
        var localhostPath = curwwwPath.substring(0, pos);
        return localhostPath + "/" + url;
    }

    fn.Request = function (m) {
        var sValue = location.search.match(new RegExp("[\?\&]" + m + "=([^\&]*)(\&?)", "i"));
        return sValue ? sValue[1] : sValue;
    }

    fn.UrlUpdateParams = function (url, name, value) {
        var r = url;
        if (r != null && r != 'undefined' && r != "") {
            value = encodeURIComponent(value);
            var reg = new RegExp("(^|)" + name + "=([^&]*)(|$)");
            var tmp = name + "=" + value;
            if (url.match(reg) != null) {
                r = url.replace(eval(reg), tmp);
            }
            else {
                if (url.match("[\?]")) {
                    r = url + "&" + tmp;
                } else {
                    r = url + "?" + tmp;
                }
            }
        }
        return r;
    }

    fn.SetMyCheckBox = function (CheckBox, Value) {
        $(CheckBox).prop("checked", false)
        if (Value) {
            $(CheckBox).prop("checked", true);
        }
    }

    fn.SetMyRadioList = function (RadioList, Vaule) {
        $("input[type='radio'][" + RadioList + "]").prop("checked", false);
        if (Vaule != null) {
            $("input[type='radio'][" + RadioList + "][value='" + Vaule + "']").prop("checked", true);
        }
    }

    fn.serializeNestedJson = function () {
        var arrObj = [];

        try {

            if (layui.table && layui.table.checkStatus("SelectedItems") && layui.table.checkStatus("SelectedItems").data) {
                arrObj.push({ name: "SelectedItems", value: layui.table.checkStatus("SelectedItems").data });
            }


        } catch (e) { };


        $("[name]").each(function () {
            if ($(this).attr("name") == "") {
                return;
            }
            if (this.tagName.toUpperCase() == "INPUT") {
                if ($(this).attr("type") == undefined) {
                    return;
                }
                if ($(this).attr("type").toUpperCase() == "RADIO" || $(this).attr("type").toUpperCase() == "CHECKBOX") {

                    if ($(this).attr("lay-skin") == "switch") {
                        if ($(this).prop('checked')) {
                            arrObj.push({ name: $(this).attr("name"), value: true });
                        }
                        else {
                            arrObj.push({ name: $(this).attr("name"), value: false });
                        }
                    }
                    else {
                        if ($(this).prop('checked')) {
                            var HasIn = 0;
                            for (i = 0; i < arrObj.length; i++) {
                                if (arrObj[i].name == $(this).attr("name")) {
                                    arrObj[i].value += "|" + $(this).val();
                                    HasIn = 1;
                                    break;
                                }
                            }
                            if (!HasIn) {
                                arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                            }
                        }
                    }
                }
                else {
                    if ($(this).attr("onblur") && $(this).attr("onblur").indexOf("fn.FormatMoney") == -1) {
                        arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                    }
                    else {
                        arrObj.push({ name: $(this).attr("name"), value: $(this).val().replace(new RegExp(',', 'gm'), '') });
                    }

                }

            }

            if (this.tagName.toUpperCase() == "SPAN") {
                arrObj.push({ name: $(this).attr("name"), value: $(this).text() });
            }

            if (this.tagName.toUpperCase() == "SELECT") {
                if ($(this).attr("ib-textBinding") == undefined) {
                    if ($(this).find("option:selected").val() != "") {
                        arrObj.push({ name: $(this).attr("name"), value: $(this).find("option:selected").val() });
                    } else {
                        arrObj.push({ name: $(this).attr("name"), value: "" });
                    }
                    //arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                }
            }

            if (this.tagName.toUpperCase() == "TEXTAREA") {
                if ($(this).val()) {
                    arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                }
                else {
                    arrObj.push({ name: $(this).attr("name"), value: $(this).text() });
                }
            }
        });

        $("[ib-textBinding]").each(function () {
            if (this.tagName.toUpperCase() == "SELECT") {
                if ($(this).find("option:selected").val() != "") {
                    arrObj.push({ name: $(this).attr("ib-textBinding"), value: $(this).find("option:selected").text() });
                    arrObj.push({ name: $(this).attr("name"), value: $(this).find("option:selected").val() });
                } else {
                    arrObj.push({ name: $(this).attr("ib-textBinding"), value: "" });
                    arrObj.push({ name: $(this).attr("name"), value: "" });
                }
            }
        });

        return arrObj;
    }

    fn.serializeNestedObject = function () {
        var json = {};
        var arrObj = [];

        try {
            //arrObj = fn.GetURLParams();
            //if (!arrObj) {
            //    arrObj = [];
            //}

            if (layui.table && layui.table.checkStatus("SelectedItems") && layui.table.checkStatus("SelectedItems").data) {
                arrObj.push({ name: "SelectedItems", value: layui.table.checkStatus("SelectedItems").data });
            }


        } catch (e) { };


        $("[name]").each(function () {
            if ($(this).attr("name") == "") {
                return;
            }
            if (this.tagName.toUpperCase() == "INPUT") {
                if ($(this).attr("type") == undefined) {
                    return;
                }
                if ($(this).attr("type").toUpperCase() == "RADIO" || $(this).attr("type").toUpperCase() == "CHECKBOX") {

                    if ($(this).attr("lay-skin") == "switch") {
                        if ($(this).prop('checked')) {
                            arrObj.push({ name: $(this).attr("name"), value: true });
                        }
                        else {
                            arrObj.push({ name: $(this).attr("name"), value: false });
                        }
                    }
                    else {
                        if ($(this).prop('checked')) {
                            var HasIn = 0;
                            for (i = 0; i < arrObj.length; i++) {
                                if (arrObj[i].name == $(this).attr("name")) {
                                    arrObj[i].value += "|" + $(this).val();
                                    HasIn = 1;
                                    break;
                                }
                            }
                            if (!HasIn) {
                                arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                            }
                        }
                    }
                }
                else {
                    if ($(this).attr("onblur") && $(this).attr("onblur").indexOf("fn.FormatMoney") == -1) {
                        arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                    }
                    else {
                        //arrObj.push({ name: $(this).attr("name"), value: $(this).val().replace(new RegExp(',', 'gm'), '') });
                        arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                    }

                }

            }

            if (this.tagName.toUpperCase() == "SPAN") {
                arrObj.push({ name: $(this).attr("name"), value: $(this).text() });
            }

            if (this.tagName.toUpperCase() == "SELECT") {
                if ($(this).attr("ib-textBinding") == undefined) {
                    if ($(this).find("option:selected").val() != "") {
                        arrObj.push({ name: $(this).attr("name"), value: $(this).find("option:selected").val() });
                    } else {
                        arrObj.push({ name: $(this).attr("name"), value: "" });
                    }
                    //arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                }
            }

            if (this.tagName.toUpperCase() == "TEXTAREA") {
                if ($(this).val()) {
                    arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                }
                else {
                    arrObj.push({ name: $(this).attr("name"), value: $(this).text() });
                }
            }
        });

        $("[ib-textBinding]").each(function () {
            if (this.tagName.toUpperCase() == "SELECT") {
                if ($(this).find("option:selected").val() != "") {
                    arrObj.push({ name: $(this).attr("ib-textBinding"), value: $(this).find("option:selected").text() });
                    arrObj.push({ name: $(this).attr("name"), value: $(this).find("option:selected").val() });
                } else {
                    arrObj.push({ name: $(this).attr("ib-textBinding"), value: "" });
                    arrObj.push({ name: $(this).attr("name"), value: "" });
                }
            }
        });

        $.each(arrObj, function () {
            if (json[this.name]) {
                if (!json[this.name].push) {
                    json[this.name] = [json[this.name]];
                }
                json[this.name].push(fn.NullToEmptyStr(this.value));
            } else {
                if (this.name.indexOf('.') > -1) {
                    var pos = this.name.indexOf('.');
                    var key = this.name.substring(0, pos);
                    if (!fn.existKeyInJSON(key, json)) {
                        json[key] = {};
                    }
                    var subKey = this.name.substring(pos + 1);
                    json[key][subKey] = fn.NullToEmptyStr(this.value);
                }
                else {
                    json[this.name] = fn.NullToEmptyStr(this.value);
                }

            }
        });

        var resultJson = {};
        for (var key in json) {
            if (key.indexOf('[') > -1) {
                var pos = key.indexOf('[');
                var realKey = key.substring(0, pos);
                if (!fn.existKeyInJSON(realKey, resultJson)) {
                    resultJson[realKey] = [];
                }
                resultJson[realKey].push(json[key]);

            }
            else {
                resultJson[key] = json[key];
            }
        }
        resultJson["timestamp"] = new Date().getTime();
        return resultJson;
    };

    fn.serializeNestedObjectParams = function (control) {
        var json = {};
        var arrObj = [];

        $("#" + control).find("[name]").each(function () {
            if ($(this).attr("name") == "") {
                return;
            }
            if (this.tagName.toUpperCase() == "INPUT") {
                if ($(this).attr("type") == undefined) {
                    return;
                }
                if ($(this).attr("type").toUpperCase() == "RADIO" || $(this).attr("type").toUpperCase() == "CHECKBOX") {

                    if ($(this).attr("lay-skin") == "switch") {
                        if ($(this).prop('checked')) {
                            arrObj.push({ name: $(this).attr("name"), value: true });
                        }
                        else {
                            arrObj.push({ name: $(this).attr("name"), value: false });
                        }
                    }
                    else {
                        if ($(this).prop('checked')) {
                            var HasIn = 0;
                            for (i = 0; i < arrObj.length; i++) {
                                if (arrObj[i].name == $(this).attr("name")) {
                                    arrObj[i].value += "|" + $(this).val();
                                    HasIn = 1;
                                    break;
                                }
                            }
                            if (!HasIn) {
                                arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                            }
                        }
                    }
                }
                else {
                    if ($(this).attr("onblur") && $(this).attr("onblur").indexOf("fn.FormatMoney") == -1) {
                        arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                    }
                    else {
                        //arrObj.push({ name: $(this).attr("name"), value: $(this).val().replaceAll("<br>", "\n").replace(new RegExp(',', 'gm'), '') });
                        arrObj.push({ name: $(this).attr("name"), value: $(this).val().replaceAll("<br>", "\n") });
                    }

                }

            }

            if (this.tagName.toUpperCase() == "SPAN") {
                arrObj.push({ name: $(this).attr("name"), value: $(this).text() });
            }

            if (this.tagName.toUpperCase() == "SELECT") {
                if ($(this).attr("ib-textBinding") == undefined) {
                    if ($(this).find("option:selected").val() != "") {
                        arrObj.push({ name: $(this).attr("name"), value: $(this).find("option:selected").val() });
                    } else {
                        arrObj.push({ name: $(this).attr("name"), value: "" });
                    }
                    //arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                }
            }

            if (this.tagName.toUpperCase() == "TEXTAREA") {
                if ($(this).val()) {
                    arrObj.push({ name: $(this).attr("name"), value: $(this).val() });
                }
                else {
                    arrObj.push({ name: $(this).attr("name"), value: $(this).text() });
                }
            }
        });

        $("#" + control).find("[ib-textBinding]").each(function () {
            if (this.tagName.toUpperCase() == "SELECT") {
                if ($(this).find("option:selected").val() != "") {
                    arrObj.push({ name: $(this).attr("ib-textBinding"), value: $(this).find("option:selected").text() });
                    arrObj.push({ name: $(this).attr("name"), value: $(this).find("option:selected").val() });
                } else {
                    arrObj.push({ name: $(this).attr("ib-textBinding"), value: "" });
                    arrObj.push({ name: $(this).attr("name"), value: "" });
                }
            }
        });

        $.each(arrObj, function () {
            if (json[this.name]) {
                if (!json[this.name].push) {
                    json[this.name] = [json[this.name]];
                }
                json[this.name].push(fn.NullToEmptyStr(this.value));
            } else {
                if (this.name.indexOf('.') > -1) {
                    var pos = this.name.indexOf('.');
                    var key = this.name.substring(0, pos);
                    if (!fn.existKeyInJSON(key, json)) {
                        json[key] = {};
                    }
                    var subKey = this.name.substring(pos + 1);
                    json[key][subKey] = fn.NullToEmptyStr(this.value);
                }
                else {
                    json[this.name] = fn.NullToEmptyStr(this.value);
                }

            }
        });

        var resultJson = {};
        for (var key in json) {
            if (key.indexOf('[') > -1) {
                var pos = key.indexOf('[');
                var realKey = key.substring(0, pos);
                if (!fn.existKeyInJSON(realKey, resultJson)) {
                    resultJson[realKey] = [];
                }
                resultJson[realKey].push(json[key]);

            }
            else {
                resultJson[key] = json[key];
            }
        }
        resultJson["timestamp"] = new Date().getTime();
        return resultJson;
    };

    fn.NullToEmptyStr = function (obj) {
        if (obj == false || obj == 0) {
            return obj;
        }
        return obj || '';
    }

    fn.existKeyInJSON = function (key, json) {
        if (key == null || key == '' || $.isEmptyObject(json)) {
            return false;
        }
        var exist = false;
        for (var k in json) {
            if (key === k) {
                exist = true;
            }
        }
        return exist;
    }

    fn.newguid = function () {
        return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0,
                v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    fn.DateFormat = function (dateValue, fmt) { //author: meizz   
        if (dateValue == null || dateValue == "") {
            $(this).val("");
            return;
        }
        else {
            var thedate = new Date(Date.parse(dateValue.replace(/-/g, "/")));
            if (!thedate) {
                $(this).val("");
                return;
            }
            else {
                if (!fmt) {
                    fmt = "yyyy-MM-dd";
                }
                var o = {
                    "M+": thedate.getMonth() + 1,                 //月份   
                    "d+": thedate.getDate(),                    //日   
                    "h+": thedate.getHours(),                   //小时   
                    "m+": thedate.getMinutes(),                 //分   
                    "s+": thedate.getSeconds(),                 //秒   
                    "q+": Math.floor((thedate.getMonth() + 3) / 3), //季度   
                    "S": thedate.getMilliseconds()             //毫秒   
                };
                if (/(y+)/.test(fmt))
                    fmt = fmt.replace(RegExp.$1, (thedate.getFullYear() + "").substr(4 - RegExp.$1.length));
                for (var k in o)
                    if (new RegExp("(" + k + ")").test(fmt))
                        fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
                $(this).val(fmt);
                return fmt;
            }
        }
    }

    fn.DateFormatWithJSONDate = function (dateValue, fmt) {
        if (dateValue == null || dateValue == "") {
            return "";
        }

        dateValue = dateValue.replace("\/Date(", "").replace(")\/", "");
        var thedate = new Date(parseInt(dateValue));
        if (!fmt) {
            fmt = "yyyy-MM-dd hh:mm:ss";
        }
        var o = {
            "M+": thedate.getMonth() + 1,                 //月份   
            "d+": thedate.getDate(),                    //日   
            "h+": thedate.getHours(),                   //小时   
            "m+": thedate.getMinutes(),                 //分   
            "s+": thedate.getSeconds(),                 //秒   
            "q+": Math.floor((thedate.getMonth() + 3) / 3), //季度   
            "S": thedate.getMilliseconds()             //毫秒   
        };
        if (/(y+)/.test(fmt))
            fmt = fmt.replace(RegExp.$1, (thedate.getFullYear() + "").substr(4 - RegExp.$1.length));
        for (var k in o)
            if (new RegExp("(" + k + ")").test(fmt))
                fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        $(this).val(fmt);

        fmt = fmt.replace(" 00:00:00", "");
        return fmt;
    }

    fn.JSONToURL = function () {
        var json = fn.serializeNestedObject();

        return Object.keys(json).map(function (key) {
            return encodeURIComponent(key) + "=" + encodeURIComponent(json[key]);
        }).join("&");
    };

    fn.UrlToObject = function () {
        var json = fn.serializeNestedObject();

        return json;
    };

    fn.ObjToUrlParams = function (data) {
        var url = "";
        for (var item in data) {
            if (data.hasOwnProperty(item)) {
                var value = data[item];
                url += ("&" + item + "=" + ((value === null || value === undefined) ? "" : value));
            }
        }
        return url;
    }

    fn.GetURLParams = function () {
        var URLParamsStr = window.location.search.replace("?", "");
        var array = URLParamsStr.split('&');
        var arrObj = [];
        $.each(array, function (idx, itm) {
            if (itm.indexOf("=") > 0) {
                arrObj.push({ name: itm.split('=')[0], value: itm.split('=')[1] });
            }
        });

        return arrObj;
    }

    fn.UrlToObj = function () {
        var URLParamsStr = window.location.search.replace("?", "");
        var array = URLParamsStr.split('&');
        var arrObj = {};
        $.each(array, function (idx, itm) {
            if (itm.indexOf("=") > 0) {
                arrObj[itm.split('=')[0]] = decodeURIComponent(itm.split('=')[1]);
            }
        });

        return arrObj;
    }

    fn.getCookie = function (name) {
        var arr, reg = new RegExp("(^| )" + name + "=([^;]*)(;|$)");
        if (arr = document.cookie.match(reg))
            return unescape(arr[2]);
        else
            return null;
    }

    fn.layerload = function () {
        top.layer.load(1, {
            shade: [0.2, '#ddd'] //0.1透明度的白色背景
        });
    }

    fn.comfirm = function (msg, func) {
        top.layer.open({
            content: msg,
            btn: ['确认', '取消'],
            btn1: function () { func(); },
            btn2: function () { fn.layerclose(); }
        });
    }

    fn.alert = function (msg) {
        top.layer.alert(msg, { closeBtn: 0 }, function () { fn.layerclose(); });
    }

    fn.layerclose = function () {
        top.layer.closeAll();
    }

    fn.ProcessStatusFormat = function (status) {
        var ProcStatus = "";
        if (status == "Running") {
            ProcStatus = "进行中";
        } else if (status == "Completed") {
            ProcStatus = "已完成";
        } else if (status == "Cancelled") {
            ProcStatus = "已取消";
        }
        return ProcStatus;
    }

    //执行当前Tab下的Search方法，刷新表格数据，必须要有search方法
    fn.SearchCurrentTabTable = function () {
        top.layui.admin.tabsBody(top.layui.admin.tabsPage.index).find(".layadmin-iframe")[0].contentWindow.Search();
    }

    //执行当前Tab下的Search方法，刷新表格数据，必须要有search方法,并且关闭所有窗口
    fn.SearchCurrentTabTableClose = function () {
        try {
            top.layui.admin.tabsBody(top.layui.admin.tabsPage.index).find(".layadmin-iframe")[0].contentWindow.Search();
        } catch (e) { };
        fn.layerclose();
    };

    fn.RefleshTableAlertClose = function (msg) {
        try {
            top.layui.admin.tabsBody(top.layui.admin.tabsPage.index).find(".layadmin-iframe")[0].contentWindow.Search();
        } catch (e) { };
        fn.alert(msg);
    }

    fn.RefleshOpenerClosePage = function (msg) {
        try {
            opener.Search();
        } catch (e) { }
        top.layer.alert(msg, { closeBtn: 0 }, function () { window.close(); });
    }

    fn.OpenLayerWindow = function (title, width, height, url) {
        top.layer.open({
            type: 2,
            title: title,
            area: [width, height],
            content: url
        });
    }

    fn.ajaxPost = function (url, data, success) {
        $.ajax({
            type: "POST",   //访问WebService使用Post方式请求
            contentType: 'application/json;charset=utf-8',
            url: url, //调用WebService的地址和方法名称组合 ---- WsURL/方法名
            data: data,         //这里是要传递的参数，格式为 data: "{paraName:paraValue}",下面将会看到       
            dataType: "json",
            beforeSend: function () {
            }, //发送请求
            success: function (response) {

                if ($.isFunction(success)) {
                    success(response);
                }
            },
            error: function (xmlHttpRequest, textStatus, errorThrown) {

            }
        });
    };

    fn.ajaxGet = function (url, data, success) {
        $.ajax({
            type: "GET",   //访问WebService使用Post方式请求
            contentType: 'application/json;charset=utf-8',
            url: url, //调用WebService的地址和方法名称组合 ---- WsURL/方法名
            data: data,         //这里是要传递的参数，格式为 data: "{paraName:paraValue}",下面将会看到       
            dataType: "json",
            beforeSend: function () {
            }, //发送请求
            success: function (response) {

                if ($.isFunction(success)) {
                    success(response);
                }
            },
            error: function (xmlHttpRequest, textStatus, errorThrown) {

            }
        });
    };

    fn.ShowImg = function (eleid, options) {
        $('#' + eleid).viewer('destroy').viewer(options);
    };

    /**数组根据数组对象中的某个属性值进行排序的方法
    * 使用例子：newArray.sort(sortByArr(['number'],false)) //表示根据number属性降序排列;若第二个参数不传递，默认表示升序排序
    * @param attr 排序的属性 ['name','sex'...],根据一个字段或者多个字段排序
    * @param rev true表示升序排列，false降序排序
    * */
    fn.sortByArr = function (arr, rev) {
        if (rev == undefined) {
            rev = 1;
        } else {
            rev = (rev) ? 1 : -1;
        }
        return function (a, b) {
            for (var i = 0; i < arr.length; i++) {
                let attr = arr[i]
                if (a[attr] != b[attr]) {
                    if (a[attr] > b[attr]) {
                        return rev * 1;
                    } else {
                        return rev * -1;
                    }
                }
            }
        }
    }
    var treeIndex = 1;
    fn.convertToTreeData = function (data, pid,maxlevel) {
        const result = []
        let temp = []
        data.sort(this.sortByArr(["seq"], true));
        for (let i = 0; i < data.length; i++) {
            if (data[i].ParentAguid === pid) {
                const obj = {
                    'name': data[i].SubTitle + "" + data[i].Title,
                    'Title': data[i].Title, 'AGUID': data[i].AGUID,
                    'Seq': data[i].seq, 'Level': data[i].Level,
                    'Video': data[i].Video,
                    'Audio': data[i].Audio,
                    'Image': data[i].Image,
                    'Attach': data[i].Attach,
                    'ScoringStandardDescription': data[i].ScoringStandardDescription,
                    'Description': data[i].Description,
                    'ScoreSection': data[i].ScoreSection,
                    'Score': ((data[i].Score == undefined) ? null : data[i].Score),
                    'icon:': "",
                    'open': true
                }

                if (data[i].Level === maxlevel) {
                    obj["TreeIndex"] = treeIndex;
                    treeIndex++;
                } else {
                    obj["TreeIndex"] = 0;
                }

                temp = this.convertToTreeData(data, data[i].AGUID, maxlevel);
                if (temp.length > 0) {
                    obj.children = temp
                }
                result.push(obj);
            }
        }
        return result
    }

    var treeIndexUsed = 1;
    fn.convertToTreeDataUsed = function (data, pid, maxlevel) {
        const result = []
        let temp = []
        data.sort(this.sortByArr(["seq"], true));
        for (let i = 0; i < data.length; i++) {
            if (data[i].ParentAguid === pid) {
                const obj = {
                    'name': data[i].SubTitle + "" + data[i].Title,
                    'Title': data[i].Title, 'ScaleDetailDefinitionAguid': data[i].ScaleDetailDefinitionAguid, 'AGUID': data[i].AGUID,
                    'Seq': data[i].seq, 'Level': data[i].Level,
                    'Video': data[i].Video,
                    'Audio': data[i].Audio,
                    'Image': data[i].Image,
                    'Attach': data[i].Attach,
                    'ScoringStandardDescription': data[i].ScoringStandardDescription,
                    'Description': data[i].Description,
                    'ScoreSection': data[i].ScoreSection,
                    'Score': ((data[i].Score == undefined) ? null : data[i].Score),
                    'icon:': "",
                    'open': true
                }

                if (data[i].Level === maxlevel) {
                    obj["TreeIndex"] = treeIndexUsed;
                    treeIndexUsed++;
                } else {
                    obj["TreeIndex"] = 0;
                }

                temp = this.convertToTreeDataUsed(data, data[i].ScaleDetailDefinitionAguid, maxlevel);
                if (temp.length > 0) {
                    obj.children = temp
                }
                result.push(obj);
            }
        }
        return result
    }

    fn.toChinesNum = function (num) {
        let changeNum = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
        let unit = ["", "十", "百", "千", "万"];
        num = parseInt(num);
        let getWan = function (temp) {
            let strArr = temp.toString().split("").reverse();
            let newNum = "";
            for (var i = 0; i < strArr.length; i++) {
                newNum = (i == 0 && strArr[i] == 0 ? "" : (i > 0 && strArr[i] == 0 && strArr[i - 1] == 0 ? "" : changeNum[strArr[i]] + (strArr[i] == 0 ? unit[0] : unit[i]))) + newNum;
            }
            return newNum;
        }
        let overWan = Math.floor(num / 10000);
        let noWan = num % 10000;
        if (noWan.toString().length < 4) { noWan = "0" + noWan; }
        return overWan ? getWan(overWan) + "万" + getWan(noWan) : getWan(num);
    }


    //日期格式化
    fn.Date.prototype.format = function (fmt) {
        var o = {
            "M+": this.getMonth() + 1, //月份
            "d+": this.getDate(), //日
            "h+": this.getHours(), //小时
            "m+": this.getMinutes(), //分
            "s+": this.getSeconds(), //秒
            "q+": Math.floor((this.getMonth() + 3) / 3), //季度
            "S": this.getMilliseconds() //毫秒
        };
        if (/(y+)/.test(fmt)) {
            fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
        }
        for (var k in o) {
            if (new RegExp("(" + k + ")").test(fmt)) {
                fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
            }
        }
        return fmt;
    }

    fn.formatBoolYesOrNo = function (value) {
        if (value == null || value == this.undefined) {
            return "";
        }
        return (value ? "是" : "否");
    };

    fn.clearNoNum = function (obj,maxVlue) {
        var res = /^(\d+\.\d{1,1}|\d+)$/;
        if (!res.test(obj.value)) {
            obj.value = "";
        } else {
            if (parseFloat(obj.value) > maxVlue) {
                obj.value = "";
            }
        }          
    };

    fn.dealNumber = function (money) {
        if (money && money != null) {
            money = String(money);
            var left = money.split('.')[0], right = money.split('.')[1];
            right = right ? (right.length >= 2 ? '.' + right.substr(0, 2) : '.' + right + '0') : '.00';
            var temp = left.split('').reverse().join('').match(/(\d{1,3})/g);
            return (Number(money) < 0 ? "-" : "") + temp.join(',').split('').reverse().join('') + right;
        } else if (money === 0) {   //注意===在这里的使用，如果传入的money为0,if中会将其判定为boolean类型，故而要另外做===判断
            return '0.00';
        } else {
            return "";
        }
    }

    fn.openwindow = function(url, name, iWidth, iHeight) {
        var url; //转向网页的地址;
        var name; //网页名称，可为空;
        var iWidth; //弹出窗口的宽度;
        var iHeight; //弹出窗口的高度;
        var iTop = (window.screen.availHeight - 30 - iHeight) / 2; //获得窗口的垂直位置;
        var iLeft = (window.screen.availWidth - 10 - iWidth) / 2; //获得窗口的水平位置;
        window.open(url, "_blank", 'height=' + iHeight + ',,innerHeight=' + iHeight + ',width=' + iWidth + ',innerWidth=' + iWidth + ',top=' + iTop + ',left=' + iLeft + ',toolbar=no,menubar=no,scrollbars=auto,resizeable=no,location=no,status=no');
    }

    //输出test接口
    exports('main', fn);
});   