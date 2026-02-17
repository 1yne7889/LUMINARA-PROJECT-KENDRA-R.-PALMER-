var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_LUMINARAPROPERTY_1 = new ol.format.GeoJSON();
var features_LUMINARAPROPERTY_1 = format_LUMINARAPROPERTY_1.readFeatures(json_LUMINARAPROPERTY_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LUMINARAPROPERTY_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LUMINARAPROPERTY_1.addFeatures(features_LUMINARAPROPERTY_1);
var lyr_LUMINARAPROPERTY_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LUMINARAPROPERTY_1, 
                style: style_LUMINARAPROPERTY_1,
                popuplayertitle: 'LUMINARA PROPERTY',
                interactive: true,
                title: '<img src="styles/legend/LUMINARAPROPERTY_1.png" /> LUMINARA PROPERTY'
            });
var format_LUMINARABLOCKS_2 = new ol.format.GeoJSON();
var features_LUMINARABLOCKS_2 = format_LUMINARABLOCKS_2.readFeatures(json_LUMINARABLOCKS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LUMINARABLOCKS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LUMINARABLOCKS_2.addFeatures(features_LUMINARABLOCKS_2);
var lyr_LUMINARABLOCKS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LUMINARABLOCKS_2, 
                style: style_LUMINARABLOCKS_2,
                popuplayertitle: 'LUMINARA BLOCKS',
                interactive: true,
                title: '<img src="styles/legend/LUMINARABLOCKS_2.png" /> LUMINARA BLOCKS'
            });
var format_KENDRARPALMERPLOT_3 = new ol.format.GeoJSON();
var features_KENDRARPALMERPLOT_3 = format_KENDRARPALMERPLOT_3.readFeatures(json_KENDRARPALMERPLOT_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KENDRARPALMERPLOT_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KENDRARPALMERPLOT_3.addFeatures(features_KENDRARPALMERPLOT_3);
var lyr_KENDRARPALMERPLOT_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KENDRARPALMERPLOT_3, 
                style: style_KENDRARPALMERPLOT_3,
                popuplayertitle: 'KENDRA R PALMER PLOT',
                interactive: true,
                title: '<img src="styles/legend/KENDRARPALMERPLOT_3.png" /> KENDRA R PALMER PLOT'
            });
var format_KENDRARPALMER_4 = new ol.format.GeoJSON();
var features_KENDRARPALMER_4 = format_KENDRARPALMER_4.readFeatures(json_KENDRARPALMER_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KENDRARPALMER_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KENDRARPALMER_4.addFeatures(features_KENDRARPALMER_4);
var lyr_KENDRARPALMER_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KENDRARPALMER_4, 
                style: style_KENDRARPALMER_4,
                popuplayertitle: 'KENDRA R. PALMER',
                interactive: true,
                title: '<img src="styles/legend/KENDRARPALMER_4.png" /> KENDRA R. PALMER'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_LUMINARAPROPERTY_1.setVisible(true);lyr_LUMINARABLOCKS_2.setVisible(true);lyr_KENDRARPALMERPLOT_3.setVisible(true);lyr_KENDRARPALMER_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_LUMINARAPROPERTY_1,lyr_LUMINARABLOCKS_2,lyr_KENDRARPALMERPLOT_3,lyr_KENDRARPALMER_4];
lyr_LUMINARAPROPERTY_1.set('fieldAliases', {'FID': 'FID', });
lyr_LUMINARABLOCKS_2.set('fieldAliases', {'id': 'id', });
lyr_KENDRARPALMERPLOT_3.set('fieldAliases', {'id': 'id', });
lyr_KENDRARPALMER_4.set('fieldAliases', {'id': 'id', });
lyr_LUMINARAPROPERTY_1.set('fieldImages', {'FID': 'TextEdit', });
lyr_LUMINARABLOCKS_2.set('fieldImages', {'id': 'TextEdit', });
lyr_KENDRARPALMERPLOT_3.set('fieldImages', {'id': 'TextEdit', });
lyr_KENDRARPALMER_4.set('fieldImages', {'id': 'TextEdit', });
lyr_LUMINARAPROPERTY_1.set('fieldLabels', {'FID': 'no label', });
lyr_LUMINARABLOCKS_2.set('fieldLabels', {'id': 'no label', });
lyr_KENDRARPALMERPLOT_3.set('fieldLabels', {'id': 'no label', });
lyr_KENDRARPALMER_4.set('fieldLabels', {'id': 'no label', });
lyr_KENDRARPALMER_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});