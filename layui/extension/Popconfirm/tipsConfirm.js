// 定义气泡确认框插件
layui.define(['layer', 'jquery'], function (exports) {
    var layer = layui.layer;
    var $ = layui.jquery;
    var version = '0.0.2';

    var filePath = layui.cache.modules.tipsConfirm.substr(0, layui.cache.modules.tipsConfirm.lastIndexOf('/'));

    layui.link(filePath + '/tipsConfirm.css?v=' + version);

    var tipsConfirm = {
        // 显示气泡确认框的方法
        show: function (options) {
            layer.closeAll('tips');
            var defaults = {
                elem: null, // 触发元素
                msg: '你确定要执行此操作吗？', // 提示信息
                okText: '确定', // 确认按钮文本
                cancelText: '取消', // 取消按钮文本
                skin: 'class-layer-tips-custom',
                success: function () { },
                ok: function () { }, // 确认回调函数
                cancel: function () { } // 取消回调函数
            };
            var opts = $.extend({}, defaults, options);

            if (!opts.elem) {
                return;
            }

            // 自定义气泡确认框的内容
            var confirmContent = '<div style="padding: 10px;color:#000;min-height:60px">' + opts.msg + '</div>' +
                '<div style="text-align: right;padding: 5px;position: absolute;right: 10px;bottom: 10px;">' +
                '<button class="layui-btn layui-btn-sm" id="confirmOk">' + opts.okText + '</button>' +
                '<button class="layui-btn layui-btn-sm layui-btn-primary" id="confirmCancel">' + opts.cancelText + '</button>' +
                '</div>';

            let tips = opts["tips"] ?? 1;

            // 显示 layer.tips 气泡框
            var tipsIndex = layer.tips(confirmContent, opts.elem, {
                tips: [1, '#fff'],
                skin: opts.skin,
                tips: tips,
                time: 0,
                area: opts.area || '200px',
                success: function (layero, index, that) {
                    //// 弹层的最外层元素的 jQuery 对象
                    //console.log(layero);
                    //// 弹层的索引值
                    //console.log(index);
                    //// 弹层内部原型链中的 this --- 2.8+
                    //console.log(that);

                    $(layero).find('#confirmOk').on('click', function () {
                        var stat = opts.ok();
                        if (stat != false) {
                            layer.close(tipsIndex);
                        }
                    });

                    // 为取消按钮绑定点击事件
                    $(layero).find('#confirmCancel').on('click', function () {
                        layer.close(tipsIndex);
                        opts.cancel();
                    });
                    if (opts.offsets != undefined && opts.offsets != null) {
                        //{"T":100,"B":100,"L":[100,200],"R":100}
                        //array 规则 t,l
                        if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsT") >= 0) {
                            const targetKey = opts.offsets.hasOwnProperty('t') ? 't' : 'T';
                            if (targetKey != undefined && targetKey != null && targetKey != "") {
                                tipsConfirm.processOffsets(opts, targetKey);
                                var values = opts.offsets[targetKey];
                                tipsConfirm.setOfficesValue(values, layero);
                            }
                        } else if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsB") >= 0) {

                            const targetKey2 = opts.offsets.hasOwnProperty('b') ? 'b' : 'B';
                            if (targetKey2 != undefined && targetKey2 != null && targetKey2 != "") {
                                tipsConfirm.processOffsets(opts, targetKey2);
                                var values = opts.offsets[targetKey2];
                                tipsConfirm.setOfficesValue(values, layero);
                            }
                        } else if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsL") >= 0) {

                            const targetKey3 = opts.offsets.hasOwnProperty('l') ? 'l' : 'L';
                            if (targetKey3 != undefined && targetKey3 != null && targetKey3 != "") {
                                tipsConfirm.processOffsets(opts, targetKey3);
                                var values = opts.offsets[targetKey3];
                                tipsConfirm.setOfficesValue(values, layero);
                            }
                        } else if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsR") >= 0) {

                            const targetKey4 = opts.offsets.hasOwnProperty('r') ? 'r' : 'R';
                            if (targetKey4 != undefined && targetKey4 != null && targetKey4 != "") {
                                tipsConfirm.processOffsets(opts, targetKey4);
                                var values = opts.offsets[targetKey4];
                                tipsConfirm.setOfficesValue(values, layero);
                            }
                        }

                    }
                    else {
                        if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsT") >= 0) {

                            //console.log("layui-layer-TipsT");
                            let leftValue = $(layero).css("left");
                            let arrowposition = $(layero).find(".layui-layer-content i").css("right");
                            //console.log($(opts.elem).outerWidth());
                            if ($(opts.elem).outerWidth() <= 14 && $(opts.elem)[0].nodeName == "I") {
                                $(layero).css("left", parseFloat(leftValue) - 15);

                                if (arrowposition == "12px") {
                                    $(layero).css("left", parseFloat(leftValue) + 5);
                                }
                            }

                        }
                        else if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsB") >= 0) {

                            //console.log("layui-layer-TipsB");
                            let leftValue = $(layero).css("left");
                            let arrowposition = $(layero).find(".layui-layer-content i").css("right");
                            //console.log($(opts.elem).outerWidth());
                            if ($(opts.elem).outerWidth() <= 14 && $(opts.elem)[0].nodeName == "I") {
                                $(layero).css("left", parseFloat(leftValue) - 15);

                                if (arrowposition == "12px") {
                                    $(layero).css("left", parseFloat(leftValue) + 5);
                                }
                            }

                        }
                        else if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsL") >= 0) {
                            //console.log("layui-layer-TipsL");

                            let topValue = $(layero).css("top");
                            if ($(opts.elem)[0].offsetHeight <= 30 && $(opts.elem)[0].nodeName == "BUTTON") {
                                $(layero).css("top", parseFloat(topValue) - 5);
                            }
                        }
                        else if ($(layero).find(".layui-layer-content i").attr("class").indexOf("layui-layer-TipsR") >= 0) {
                            //console.log("layui-layer-TipsR");

                            let topValue = $(layero).css("top");
                            if ($(opts.elem)[0].offsetHeight <= 30 && $(opts.elem)[0].nodeName == "BUTTON") {
                                $(layero).css("top", parseFloat(topValue) - 5);
                            }
                        }
                    }


                    // 监听 document 的点击事件
                    document.addEventListener('click', function (e) {
                        // 获取 tips 元素
                        var tipsElement = document.querySelector('.layui-layer-tips');
                        if (tipsElement) {
                            // 判断点击目标是否在 tips 元素内部或就是 tips 元素本身
                            if (!tipsElement.contains(e.target) && e.target !== opts.elem) {
                                // 若点击目标不在 tips 内且不是触发按钮，则关闭 tips
                                layer.close(tipsIndex);
                                // 移除 document 的点击事件监听器，避免重复监听
                                document.removeEventListener('click', arguments.callee);
                            }
                        }
                    });

                    opts.success();
                }
            });






        },
        //规则为t,l
        setOfficesValue: function (values, layero) {
            for (var i = 0; i < values.length; i++) {
                if (i == 0) {
                    let topValue = $(layero).css("top");
                    $(layero).css("top", parseFloat(topValue) + values[i]);
                } else if (i == 1) {
                    let leftValue = $(layero).css("left");
                    $(layero).css("left", parseFloat(leftValue) + values[i]);
                }
            }
        },
        processOffsets: function (opts, targetKey) {
            if (opts && opts.offsets) {
                //const targetKey = opts.offsets.hasOwnProperty('t') ? 't' : 'T';
                if (opts.offsets.hasOwnProperty(targetKey)) {
                    const value = opts.offsets[targetKey];
                    if (Array.isArray(value)) {
                        while (value.length < 2) {
                            value.push(0);
                        }
                    } else if (typeof value === 'number') {
                        opts.offsets[targetKey] = [value, 0];
                    } else {
                        opts.offsets[targetKey] = [0, 0];
                    }
                } else {
                    opts.offsets[targetKey] = [0, 0];
                }
            }
            return opts;
        }
    };

    // 导出插件
    exports('tipsConfirm', tipsConfirm);
});