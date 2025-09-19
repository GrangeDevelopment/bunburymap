var size = 0;
var placement = 'point';

var style_GlenIrisDistrictStructurePlanEast_72 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; var value = feature.get("");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if ("" !== null) {
        labelText = String("");
    }
    var style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(80,205,255,1.0)', lineDash: [24.699999999999996,4.9399999999999995], lineCap: 'butt', lineJoin: 'miter', width: 4.9399999999999995}),fill: new ol.style.Fill({color: 'rgba(211,10,232,0.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];

    return style;
};
