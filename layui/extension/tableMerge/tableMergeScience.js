/**
 *
 * @name:  子表格扩展
 * @author: yelog
 * @link: https://github.com/yelog/layui-soul-table
 * @license: MIT
 * @version: v1.8.0
 */
layui.define(['table'], function (exports) {

    var $ = layui.jquery;

    // 封装方法
    var mod = {
        /**
         * 渲染入口
         * @param myTable
         */
        render: function (myTable, treeTable) {
            var tableBox = $(myTable.elem).next().children('.layui-table-box'),
                $main = $(tableBox.children('.layui-table-body').children('table').children('tbody').children('tr').toArray().reverse()),
                $fixLeft = $(tableBox.children('.layui-table-fixed-l').children('.layui-table-body').children('table').children('tbody').children('tr').toArray().reverse()),
                $fixRight = $(tableBox.children('.layui-table-fixed-r').children('.layui-table-body').children('table').children('tbody').children('tr').toArray().reverse()),
                mergeRecord = {};

            function getAllChildren(node) {
                let result = [node];
                if (node.children != undefined) {
                    for (let i = 0; i < node.children.length; i++) {
                        let data = getAllChildren(node.children[i]);
                        if (data != undefined) {
                            result = result.concat(data);
                        }
                    }
                }
                return result;
            }
            let myTableData = layui.table.cache[myTable.id];
            let dataList = [];
            if (myTableData.length > 0) {
                for (var i = 0; i < myTableData.length; i++) {
                    dataList = dataList.concat(getAllChildren(myTableData[i]));
                }
            }

            layui.each(myTable.cols, function (i1, item1) {
                layui.each(item1, function (i2, item2) {
                    if (item2.merge && item2.field) {
                        var mergeField = [item2.field];
                        if (item2.merge !== true) {
                            if (typeof item2.merge === 'string') {
                                mergeField = [item2.merge]
                            } else {
                                mergeField = item2.merge
                            }
                        }
                        mergeRecord[myTable.index + '-' + i1 + '-' + i2] = { mergeField: mergeField, rowspan: 1 }
                    }
                })
            })

            $main.each(function (i) {

                for (var item in mergeRecord) {
                    if (i === $main.length - 1 || isMaster(i, item)) {
                        $(this).children('[data-key="' + item + '"]').attr('rowspan', mergeRecord[item].rowspan);
                        $fixLeft.eq(i).children('[data-key="' + item + '"]').attr('rowspan', mergeRecord[item].rowspan);
                        $fixRight.eq(i).children('[data-key="' + item + '"]').attr('rowspan', mergeRecord[item].rowspan);
                        mergeRecord[item].rowspan = 1;
                    } else {
                        $(this).children('[data-key="' + item + '"]').remove();
                        $fixLeft.eq(i).children('[data-key="' + item + '"]').remove();
                        $fixRight.eq(i).children('[data-key="' + item + '"]').remove();
                        mergeRecord[item].rowspan += 1;

                    }
                }
            })



            function isMaster(index, item) {
                var mergeField = mergeRecord[item].mergeField;
                var dataLength = dataList.length;
                for (var i = 0; i < mergeField.length; i++) {

                    if (dataList[dataLength - 2 - index][mergeField[i]]
                        !== dataList[dataLength - 1 - index][mergeField[i]]) {
                        return true;
                    }
                }
                return false;
            }
        },
        treeRender: function (myTable, trData, expandFlag, treeTable) {
            var tableBox = $(myTable.elem).next().children('.layui-table-box'),
                $main = $(tableBox.children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                $fixLeft = $(tableBox.children('.layui-table-fixed-l').children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                $fixRight = $(tableBox.children('.layui-table-fixed-r').children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                mergeRecord = {};

            layui.each(myTable.cols, function (i1, item1) {
                layui.each(item1, function (i2, item2) {
                    if (item2.merge && item2.field) {
                        var mergeField = [item2.field];
                        if (item2.merge !== true) {
                            if (typeof item2.merge === 'string') {
                                mergeField = [item2.merge]
                            } else {
                                mergeField = item2.merge
                            }
                        }
                        mergeRecord[myTable.index + '-' + i1 + '-' + i2] = { mergeField: mergeField, rowspan: 1 }
                    }
                })
            })

            if (expandFlag) {

                function getAllChildren(node) {
                    let result = [node];
                    if (node.children == undefined) {
                        return;
                    }
                    for (let i = 0; i < node.children.length; i++) {
                        let data = getAllChildren(node.children[i]);
                        if (data != undefined) {
                            result = result.concat(data);
                        }
                    }
                    return result;
                }

                let dataList = getAllChildren(trData);

                $.each(dataList, function (index, item) {

                    let row = $($main).parent().find(`[lay-data-index=${item["LAY_DATA_INDEX"]}]`);
                    if (row.length == 0) {
                        return;
                    }
                    let rowleft = $($fixLeft).parent().find(`[lay-data-index=${item["LAY_DATA_INDEX"]}]`);
                    let rowRight = $($fixRight).parent().find(`[lay-data-index=${item["LAY_DATA_INDEX"]}]`);

                    for (var mitem in mergeRecord) {

                        if ($(row).attr("data-level") == "0") {
                            return;
                        }

                        $(row).children('[data-key="' + mitem + '"]').remove();
                        $(rowleft).children('[data-key="' + mitem + '"]').remove();
                        $(rowRight).children('[data-key="' + mitem + '"]').remove();
                    }
                });
            }

            let firstLevel = [];
            let leftLevel = [];
            let rightLevel = [];
            $main.each(function (i) {
                if (($(this).attr("class") + "").indexOf("layui-hide") >= 0) {
                    return;
                }

                for (var item in mergeRecord) {

                    if ($(this).attr("data-level") == "0" && $(this).children('[data-key="' + item + '"]').length > 0) {

                        $(this).children('[data-key="' + item + '"]').attr("rowspan", "1");

                        $fixLeft.eq(i).children('[data-key="' + item + '"]').attr('rowspan', "1");
                        $fixRight.eq(i).children('[data-key="' + item + '"]').attr('rowspan', "1");

                        firstLevel.push($(this));
                        leftLevel.push($fixLeft.eq(i));
                        rightLevel.push($fixRight.eq(i));

                    } else {
                        var lastfirstLevel = firstLevel[firstLevel.length - 1];
                        var lastleftfirstLevel = leftLevel[leftLevel.length - 1];
                        var lastrightfirstLevel = rightLevel[rightLevel.length - 1];

                        let rowspan = parseInt($(lastfirstLevel).children('[data-key="' + item + '"]').attr("rowspan"));
                        rowspan++;

                        $(lastfirstLevel).children('[data-key="' + item + '"]').attr("rowspan", rowspan);
                        $(lastleftfirstLevel).children('[data-key="' + item + '"]').attr("rowspan", rowspan);
                        $(lastrightfirstLevel).children('[data-key="' + item + '"]').attr("rowspan", rowspan);

                        //treeTable.addNodes(myTable.id, {
                        //    parentIndex: 0, // 一般在 tool 事件中，可通过对应数据项中的 `LAY_DATA_INDEX` 特定属性获得
                        //    index: firstLevel.length,
                        //    data: {
                        //        city: '合计'
                        //    }
                        //});
                    }
                }

            });

        },

        treeMergeRender: function (myTable, treeTable) {
            var tableBox = $(myTable.elem).next().children('.layui-table-box'),
                $main = $(tableBox.children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                $fixLeft = $(tableBox.children('.layui-table-fixed-l').children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                $fixRight = $(tableBox.children('.layui-table-fixed-r').children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                mergeRecord = {};


            layui.each(myTable.cols, function (i1, item1) {
                layui.each(item1, function (i2, item2) {
                    if (item2.merge && item2.field) {
                        var mergeField = [item2.field];
                        if (item2.merge !== true) {
                            if (typeof item2.merge === 'string') {
                                mergeField = [item2.merge]
                            } else {
                                mergeField = item2.merge
                            }
                        }
                        mergeRecord[myTable.index + '-' + i1 + '-' + i2] = { mergeField: mergeField, rowspan: 1 }
                    }
                })
            });

            function getAllChildren(node) {
                let result = [node];
                if (node.children != undefined) {
                    for (let i = 0; i < node.children.length; i++) {
                        let data = getAllChildren(node.children[i]);
                        if (data != undefined) {
                            result = result.concat(data);
                        }
                    }
                }
                return result;
            }

            let myTableData = layui.table.cache[myTable.id];
            let dataList = [];
            if (myTableData.length > 0) {
                for (var i = 0; i < myTableData.length; i++) {
                    dataList = dataList.concat(getAllChildren(myTableData[i]));
                }
            }

            resetRowspan();

            $main.each(function (i) {
                var datalevel = $(this).attr("data-level");
                if (datalevel != 0) {
                    for (var item in mergeRecord) {
                        $(this).children('[data-key="' + item + '"]').remove();
                        $fixLeft.eq(i).children('[data-key="' + item + '"]').remove();
                        $fixRight.eq(i).children('[data-key="' + item + '"]').remove();
                    }
                }
            });

            let trList = [];
            let lefttrList = [];
            let righttrList = [];
            $main.each(function (i) {

                totalMerge($(this), $fixLeft.eq(i), $fixRight.eq(i));

                if ($(this).attr("class") == "layui-hide") {
                    return;
                }

                for (var item in mergeRecord) {
                    var datalevel = $(this).attr("data-level");

                    if (trList.length > 0) {
                        let lasttr = trList[trList.length - 1];
                        let leftlasttr = lefttrList[lefttrList.length - 1];
                        let rightlasttr = righttrList[righttrList.length - 1];
                        if (isMasterMul($(lasttr), $(this), item)) {
                            //不相等
                            if (datalevel == 0) {
                                trList.push($(this));
                                lefttrList.push($fixLeft.eq(i));
                                righttrList.push($fixRight.eq(i));

                            } else {
                                $(this).children('[data-key="' + item + '"]').remove();
                                $fixLeft.eq(i).children('[data-key="' + item + '"]').remove();
                                $fixRight.eq(i).children('[data-key="' + item + '"]').remove();

                                setRowspan($(lasttr), $(leftlasttr), $(rightlasttr), item);
                            }

                        }
                        else {
                            $(this).children('[data-key="' + item + '"]').remove();
                            $fixLeft.eq(i).children('[data-key="' + item + '"]').remove();
                            $fixRight.eq(i).children('[data-key="' + item + '"]').remove();

                            setRowspan($(lasttr), $(leftlasttr), $(rightlasttr), item);
                        }
                    }
                    else {
                        trList.push($(this));
                        lefttrList.push($fixLeft.eq(i));
                        righttrList.push($fixRight.eq(i));
                    }
                }
            });

            function isMasterMul(tr1, tr2, item) {

                //true 不相同，false 相同

                var mergeField = mergeRecord[item].mergeField;
                for (var i = 0; i < mergeField.length; i++) {

                    let tabletd = $(tr1).children(`[data-field='${mergeField[i]}']`);
                    let tdtext = $(tabletd).text();

                    let prevtabletd = $(tr2).children(`[data-field='${mergeField[i]}']`);

                    if (prevtabletd.length == 0) {
                        return false;
                    }

                    let prevtext = $(prevtabletd).text();

                    let id = $(tr2).children(`[data-field='id']`).text();

                    let row = dataList.filter((c) => { return c.id == id })[0];

                    if (row == undefined) {
                        return true;
                    }

                    let mergetype = row["mergetype"];

                    if (row == undefined || (mergetype == "summarytotal" || mergetype == "grouptotal")) {
                        return true;
                    }
                    if (tdtext !== prevtext) {
                        return true;
                    }
                }
                return false;
            }

            function setRowspan(tr, lefttr, righttr, item) {
                let rowspan = parseInt($(tr).children('[data-key="' + item + '"]').attr('rowspan'));
                if (isNaN(rowspan)) {
                    rowspan = 1;
                }
                rowspan++;
                $(tr).children('[data-key="' + item + '"]').attr('rowspan', rowspan);
                $(lefttr).children('[data-key="' + item + '"]').attr('rowspan', rowspan);
                $(righttr).children('[data-key="' + item + '"]').attr('rowspan', rowspan);
            }

            function resetRowspan() {
                $main.each(function (i) {

                    for (var item in mergeRecord) {
                        $(this).children('[data-key="' + item + '"]').attr('rowspan', 1);
                        $fixLeft.eq(i).children('[data-key="' + item + '"]').attr('rowspan', 1);
                        $fixRight.eq(i).children('[data-key="' + item + '"]').attr('rowspan', 1);
                    }
                });
            }

            function totalMerge(tr, lefttr, righttr) {
                let row = null;
                let id = $(tr).children(`[data-field='id']`).text();

                row = dataList.filter((c) => { return c.id == id })[0];
                if (id == "") {
                    let budgetProject = $(tr).children(`[data-field='budgetProject']`).text();
                    row = dataList.filter((c) => { return c.budgetProject == budgetProject })[0];
                    if (budgetProject == "") {
                        let companyName = $(tr).children(`[data-field='companyName']`).text();
                        row = dataList.filter((c) => { return c.companyName == companyName })[0];
                    }
                }
                if (id == "" && row["companyName"] == "集团合计") {
                    $(lefttr).children(`td`).eq(1).remove();
                    $(lefttr).children(`td`).eq(2).remove();
                    $($(lefttr).children(`td`).eq(0)).attr("colspan", 3);
                    $(lefttr).children(`td`).eq(1).remove();
                    $(tr).css({ "background-color": "#7b93a6", "color": "#fff" });
                    $($(lefttr).children(`td`).eq(0)).css({ "text-align": "center" });
                    $($(lefttr).children(`td`).eq(0).children("div").eq(0)).css({ "width": "100%" });
                    $(lefttr).css({ "background-color": "#7b93a6", "color": "#fff" });
                } else {
                    if (row != undefined && (row["mergetype"] == "summarytotal" || row["mergetype"] == "grouptotal")) {

                        //$(tr).children(`td`).eq(4).remove();
                        //$(tr).children(`td`).eq(4).remove();
                        //$(tr).children(`td`).eq(0).remove();
                        $(tr).children(`td`).eq(0).remove();
                        $(tr).children(`td`).eq(1).remove();

                        //$($(tr).children(`td`).eq(0)).attr("colspan", 5);
                        $($(tr).children(`td`).eq(0)).attr("colspan", 2);
                        $($(tr).children(`td`).eq(0)).css({ "text-align": "center" });
                        $($(tr).children(`td`).eq(0).children("div").eq(0)).css({ "width": "100%" });
                        $(tr).css({ "background-color": "#7b93a6", "color": "#fff" });


                        //$(lefttr).children(`td`).eq(4).remove();
                        //$(lefttr).children(`td`).eq(4).remove();
                        //$(lefttr).children(`td`).eq(0).remove();
                        $(lefttr).children(`td`).eq(0).remove();
                        $(lefttr).children(`td`).eq(1).remove();

                        //$($(lefttr).children(`td`).eq(0)).attr("colspan", 5);
                        $($(lefttr).children(`td`).eq(0)).attr("colspan", 2);

                        $($(lefttr).children(`td`).eq(0)).css({ "text-align": "center" });
                        $($(lefttr).children(`td`).eq(0).children("div").eq(0)).css({ "width": "100%" });
                        $(lefttr).css({ "background-color": "#7b93a6", "color": "#fff" });

                        //$(righttr).children(`td`).eq(3).remove();
                        //$(righttr).children(`td`).eq(3).remove();
                        //$(righttr).children(`td`).eq(0).remove();
                        //$(righttr).children(`td`).eq(0).remove();
                        //$($(righttr).children(`td`).eq(0)).attr("colspan", 5);
                        //$($(righttr).children(`td`).eq(0)).css({ "text-align": "center" });
                        //$($(righttr).children(`td`).eq(0).children("div").eq(0)).css({ "width": "100%" });
                    }
                }
            }
        },

        treeMergeExpandRender: function (myTable, treeTable) {
            var tableBox = $(myTable.elem).next().children('.layui-table-box'),
                $main = $(tableBox.children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                $fixLeft = $(tableBox.children('.layui-table-fixed-l').children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                $fixRight = $(tableBox.children('.layui-table-fixed-r').children('.layui-table-body').children('table').children('tbody').children('tr').toArray()),
                mergeRecord = {};

            layui.each(myTable.cols, function (i1, item1) {
                layui.each(item1, function (i2, item2) {
                    if (item2.merge && item2.field) {
                        var mergeField = [item2.field];
                        if (item2.merge !== true) {
                            if (typeof item2.merge === 'string') {
                                mergeField = [item2.merge]
                            } else {
                                mergeField = item2.merge
                            }
                        }
                        mergeRecord[myTable.index + '-' + i1 + '-' + i2] = { mergeField: mergeField, rowspan: 1 }
                    }
                })
            });

            function getAllChildren(node) {
                let result = [node];
                if (node.children != undefined) {
                    for (let i = 0; i < node.children.length; i++) {
                        let data = getAllChildren(node.children[i]);
                        if (data != undefined) {
                            result = result.concat(data);
                        }
                    }
                }
                return result;
            }
            let myTableData = layui.table.cache[myTable.id];
            let dataList = [];
            if (myTableData.length > 0) {
                for (var i = 0; i < myTableData.length; i++) {
                    dataList = dataList.concat(getAllChildren(myTableData[i]));
                }
            }


        }
    };

    // 输出
    exports('tableMergeScience', mod);
});
