layui.define('jquery', function (exports) {
    var $ = layui.$;
    var global = {
        enums: {
            responseStatus: {
                success: 0, //成功
                exception: 1, //异常
                failure: 2, //失败,
                noneffect: 3, //无效
                loginNone: 4//需要重新登陆
            }
        },
        methods: {
            getQueryString: function (name) {
                var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
                var r = window.location.search.substr(1).match(reg);
                if (r != null) return unescape(r[2]); return null;
            },
            getQueryString: function (name, url) {
                if (!url) {
                    url = window.location.search;
                }
                var index = url.indexOf("?");
                if (index !== -1) {
                    url = url.substr(index + 1);
                }
                var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
                var r = url.match(reg);
                return r != null && r.length === 4 ? decodeURIComponent(r[2]) : null;
            },
            ajaxGet: function (url, data, success) {
                data = data || {};
                var d = new Date();
                var ajaxUrl = "" + url + "?Time=" + d.getTime();
                for (var item in data) {
                    if (data.hasOwnProperty(item)) {
                        var value = data[item];
                        ajaxUrl += ("&" + item + "=" + ((value === null || value === undefined) ? "" : value));
                    }
                }
                $.ajax({
                    type: "Get",   //访问WebService使用Post方式请求
                    contentType: "application/json", //WebService 会返回Json类型
                    url: ajaxUrl, //调用WebService的地址和方法名称组合 ---- WsURL/方法名
                    async: false,
                    dataType: "json",
                    beforeSend: function () {
                    }, //发送请求
                    success: function (response) {

                        if (response.Status == global.enums.responseStatus.loginNone) {
                            alert(response.Result);

                            window.opener = null;
                            window.open('', '_self');
                            window.close();
                        }

                        if ($.isFunction(success)) {
                            success(response);
                        }
                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {

                    }
                });
            },
            ajaxGetAsync: function (url, data, success) {
                data = data || {};
                var d = new Date();
                var ajaxUrl = "" + url + "?Time=" + d.getTime();
                for (var item in data) {
                    if (data.hasOwnProperty(item)) {
                        var value = data[item];
                        ajaxUrl += ("&" + item + "=" + ((value === null || value === undefined) ? "" : value));
                    }
                }
                $.ajax({
                    type: "Get",   //访问WebService使用Post方式请求
                    contentType: "application/json", //WebService 会返回Json类型
                    url: ajaxUrl, //调用WebService的地址和方法名称组合 ---- WsURL/方法名
                    async: true,
                    dataType: "json",
                    beforeSend: function () {
                    }, //发送请求
                    success: function (response) {

                        if (response.Status == global.enums.responseStatus.loginNone) {
                            alert(response.Result);

                            window.opener = null;
                            window.open('', '_self');
                            window.close();
                        }

                        if ($.isFunction(success)) {
                            success(response);
                        }
                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {

                    }
                });
            },
            ajaxPost: function (url, data, success) {
                $.ajax({
                    type: "POST",   //访问WebService使用Post方式请求
                    contentType: "application/x-www-form-urlencoded", //WebService 会返回Json类型
                    //contentType: "application/json",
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
            },
            drawLogo: function (text, fillStyle, font) {
                // 创建画布
                let canvas = document.createElement('canvas');
                // 绘制文字环境
                let context = canvas.getContext('2d');
                // 设置字体
                context.font = font;
                // 获取字体宽度
                let width = context.measureText(text).width;
                // 如果宽度不够 240
                if (width < 70) {
                    width = 70;
                } else {
                    width = width + 30;
                }
                // 画布宽度
                canvas.width = width;
                // 画布高度
                canvas.height = width;
                // 填充白色
                context.fillStyle = '#43BB9B';
                // 绘制文字之前填充白色
                context.fillRect(0, 0, canvas.width, canvas.height);
                // 设置字体
                context.font = font;
                // 设置水平对齐方式
                context.textAlign = 'center';
                // 设置垂直对齐方式
                context.textBaseline = 'middle';
                // 设置字体颜色
                context.fillStyle = fillStyle;
                // 绘制文字（参数：要写的字，x坐标，y坐标）
                context.fillText(text, canvas.width / 2, canvas.height / 2);
                // 生成图片信息
                let dataUrl = canvas.toDataURL('image/png');
                return dataUrl;
            },
            newGuid: function () {
                return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
                    var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
                    return v.toString(16);
                })
            },
            //解析公式
            extractFields: function (formula) {
                const regex = /\{([^}]+)\}/g;
                const fields = [];
                let match;
                while ((match = regex.exec(formula)) !== null) {
                    fields.push(match[1]);
                }
                return fields;
            },
            getValuesByPaths: function (obj, paths) {
                const result = {};
                for (let path of paths) {
                    let current = obj;
                    const parts = path.split('.');
                    for (let part of parts) {
                        if (current && typeof current === 'object' && part in current) {
                            current = current[part];
                        } else {
                            current = undefined;
                            break;
                        }
                    }
                    result[path] = current;
                }
                return result;
            },
            evaluateFormula: function (formula, fieldValues) {
                // 正则表达式匹配 {} 中的字段
                const regex = /\{([^}]+)\}/g;
                let match;
                // 复制公式以避免修改原始公式
                let parsedFormula = formula;

                // 替换公式中的 {} 字段为实际值
                while ((match = regex.exec(formula)) !== null) {
                    const fieldName = match[1];
                    const fieldValue = fieldValues[fieldName];
                    if (fieldValue !== undefined) {
                        parsedFormula = parsedFormula.replace(match[0], fieldValue);
                    } else {
                        throw new Error(`Field "${fieldName}" not found in fieldValues.`);
                    }
                }

                try {
                    // 使用 Function 构造函数动态执行解析后的公式
                    let result = new Function('return ' + parsedFormula)();
                    if (isNaN(result)) {
                        return 0.00;
                    }
                    return result;
                } catch (error) {
                    return 0.00;
                    //throw new Error(`Error evaluating formula: ${error.message}`);
                }
            }
        }
    };

    exports('global', global);

});  