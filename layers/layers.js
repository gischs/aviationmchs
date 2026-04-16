ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([3941914.213227, 4273643.796429, 11740319.820485, 8170426.238293]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_distance250km_1 = new ol.format.GeoJSON();
var features_distance250km_1 = format_distance250km_1.readFeatures(json_distance250km_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_distance250km_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_distance250km_1.addFeatures(features_distance250km_1);
var lyr_distance250km_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_distance250km_1, 
                style: style_distance250km_1,
                popuplayertitle: 'distance250km',
                interactive: true,
                title: '<img src="styles/legend/distance250km_1.png" /> distance250km'
            });
var format_distance1000km_2 = new ol.format.GeoJSON();
var features_distance1000km_2 = format_distance1000km_2.readFeatures(json_distance1000km_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_distance1000km_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_distance1000km_2.addFeatures(features_distance1000km_2);
var lyr_distance1000km_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_distance1000km_2, 
                style: style_distance1000km_2,
                popuplayertitle: 'distance1000km',
                interactive: true,
                title: '<img src="styles/legend/distance1000km_2.png" /> distance1000km'
            });
var format_distance500km_3 = new ol.format.GeoJSON();
var features_distance500km_3 = format_distance500km_3.readFeatures(json_distance500km_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_distance500km_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_distance500km_3.addFeatures(features_distance500km_3);
var lyr_distance500km_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_distance500km_3, 
                style: style_distance500km_3,
                popuplayertitle: 'distance500km',
                interactive: true,
                title: '<img src="styles/legend/distance500km_3.png" /> distance500km'
            });
var format__4 = new ol.format.GeoJSON();
var features__4 = format__4.readFeatures(json__4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__4.addFeatures(features__4);
var lyr__4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__4, 
                style: style__4,
                popuplayertitle: 'Границы районов',
                interactive: true,
                title: '<img src="styles/legend/_4.png" /> Границы районов'
            });
var format__5 = new ol.format.GeoJSON();
var features__5 = format__5.readFeatures(json__5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__5.addFeatures(features__5);
var lyr__5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__5, 
                style: style__5,
                popuplayertitle: 'Границы областей',
                interactive: false,
                title: '<img src="styles/legend/_5.png" /> Границы областей'
            });
var format_8_6 = new ol.format.GeoJSON();
var features_8_6 = format_8_6.readFeatures(json_8_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_8_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_8_6.addFeatures(features_8_6);
var lyr_8_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_8_6, 
                style: style_8_6,
                popuplayertitle: 'Ми-8',
                interactive: true,
                title: '<img src="styles/legend/8_6.png" /> Ми-8'
            });
var format_EC145_7 = new ol.format.GeoJSON();
var features_EC145_7 = format_EC145_7.readFeatures(json_EC145_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EC145_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EC145_7.addFeatures(features_EC145_7);
var lyr_EC145_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EC145_7, 
                style: style_EC145_7,
                popuplayertitle: 'EC145',
                interactive: true,
                title: '<img src="styles/legend/EC145_7.png" /> EC145'
            });
var format_L410_8 = new ol.format.GeoJSON();
var features_L410_8 = format_L410_8.readFeatures(json_L410_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_L410_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_L410_8.addFeatures(features_L410_8);
var lyr_L410_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_L410_8, 
                style: style_L410_8,
                popuplayertitle: 'L410',
                interactive: true,
                title: '<img src="styles/legend/L410_8.png" /> L410'
            });
var group_Aviation = new ol.layer.Group({
                                layers: [lyr_8_6,lyr_EC145_7,lyr_L410_8,],
                                fold: 'open',
                                title: 'Aviation'});
var group_Distance = new ol.layer.Group({
                                layers: [lyr_distance250km_1,lyr_distance1000km_2,lyr_distance500km_3,],
                                fold: 'open',
                                title: 'Distance'});

lyr_OSMStandard_0.setVisible(true);lyr_distance250km_1.setVisible(true);lyr_distance1000km_2.setVisible(true);lyr_distance500km_3.setVisible(true);lyr__4.setVisible(true);lyr__5.setVisible(true);lyr_8_6.setVisible(true);lyr_EC145_7.setVisible(true);lyr_L410_8.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_Distance,lyr__4,lyr__5,group_Aviation];
lyr_distance250km_1.set('fieldAliases', {'FID': 'FID', });
lyr_distance1000km_2.set('fieldAliases', {'FID': 'FID', });
lyr_distance500km_3.set('fieldAliases', {'FID': 'FID', });
lyr__4.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'OBJECTID': 'OBJECTID', 'CODE': 'CODE', 'POPULATION': 'POPULATION', 'POPULATI_1': 'POPULATI_1', 'POPULATI_2': 'POPULATI_2', 'NAMEOBL': 'NAMEOBL', 'USL': 'USL', 'NAMER': 'NAMER', 'NAMEK': 'NAMEK', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', 'type': 'type', });
lyr__5.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'OBJECTID': 'OBJECTID', 'USL': 'USL', 'NAME_CNTR': 'NAME_CNTR', 'POPULATION': 'POPULATION', 'POPULATI_1': 'POPULATI_1', 'POPULATI_2': 'POPULATI_2', 'NAMER': 'NAMER', 'NAMEK': 'NAMEK', 'CODE': 'CODE', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', });
lyr_8_6.set('fieldAliases', {'aircraft': 'aircraft', 'pilot_in_c': 'pilot_in_c', 'contact_nu': 'contact_nu', 'visible': 'visible', });
lyr_EC145_7.set('fieldAliases', {'aircraft': 'aircraft', 'pilot_in_c': 'pilot_in_c', 'contact_nu': 'contact_nu', 'visible': 'visible', });
lyr_L410_8.set('fieldAliases', {'aircraft': 'aircraft', 'pilot_in_c': 'pilot_in_c', 'contact_nu': 'contact_nu', 'FID': 'FID', });
lyr_distance250km_1.set('fieldImages', {'FID': 'TextEdit', });
lyr_distance1000km_2.set('fieldImages', {'FID': 'TextEdit', });
lyr_distance500km_3.set('fieldImages', {'FID': 'TextEdit', });
lyr__4.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'OBJECTID': 'TextEdit', 'CODE': 'TextEdit', 'POPULATION': 'TextEdit', 'POPULATI_1': 'TextEdit', 'POPULATI_2': 'TextEdit', 'NAMEOBL': 'TextEdit', 'USL': 'TextEdit', 'NAMER': 'TextEdit', 'NAMEK': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', 'type': 'TextEdit', });
lyr__5.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'OBJECTID': 'TextEdit', 'USL': 'TextEdit', 'NAME_CNTR': 'TextEdit', 'POPULATION': 'TextEdit', 'POPULATI_1': 'TextEdit', 'POPULATI_2': 'TextEdit', 'NAMER': 'TextEdit', 'NAMEK': 'TextEdit', 'CODE': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', });
lyr_8_6.set('fieldImages', {'aircraft': 'TextEdit', 'pilot_in_c': 'TextEdit', 'contact_nu': 'TextEdit', 'visible': '', });
lyr_EC145_7.set('fieldImages', {'aircraft': 'TextEdit', 'pilot_in_c': 'TextEdit', 'contact_nu': 'TextEdit', 'visible': 'TextEdit', });
lyr_L410_8.set('fieldImages', {'aircraft': 'TextEdit', 'pilot_in_c': 'TextEdit', 'contact_nu': 'TextEdit', 'FID': 'TextEdit', });
lyr_distance250km_1.set('fieldLabels', {'FID': 'no label', });
lyr_distance1000km_2.set('fieldLabels', {'FID': 'no label', });
lyr_distance500km_3.set('fieldLabels', {'FID': 'no label', });
lyr__4.set('fieldLabels', {'Name': 'hidden field', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'OBJECTID': 'hidden field', 'CODE': 'hidden field', 'POPULATION': 'hidden field', 'POPULATI_1': 'hidden field', 'POPULATI_2': 'hidden field', 'NAMEOBL': 'header label - visible with data', 'USL': 'hidden field', 'NAMER': 'header label - visible with data', 'NAMEK': 'hidden field', 'SHAPE_STAr': 'hidden field', 'SHAPE_STLe': 'hidden field', 'type': 'hidden field', });
lyr__5.set('fieldLabels', {'Name': 'hidden field', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'OBJECTID': 'hidden field', 'USL': 'hidden field', 'NAME_CNTR': 'hidden field', 'POPULATION': 'hidden field', 'POPULATI_1': 'hidden field', 'POPULATI_2': 'hidden field', 'NAMER': 'header label - always visible', 'NAMEK': 'hidden field', 'CODE': 'hidden field', 'SHAPE_STAr': 'hidden field', 'SHAPE_STLe': 'hidden field', });
lyr_8_6.set('fieldLabels', {'aircraft': 'no label', 'pilot_in_c': 'no label', 'contact_nu': 'no label', 'visible': 'no label', });
lyr_EC145_7.set('fieldLabels', {'aircraft': 'no label', 'pilot_in_c': 'no label', 'contact_nu': 'no label', 'visible': 'no label', });
lyr_L410_8.set('fieldLabels', {'aircraft': 'no label', 'pilot_in_c': 'no label', 'contact_nu': 'no label', 'FID': 'no label', });
lyr_L410_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});