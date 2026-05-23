var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_AR_50K_1 = format_ADMINISTRASIKECAMATAN_AR_50K_1.readFeatures(json_ADMINISTRASIKECAMATAN_AR_50K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1.addFeatures(features_ADMINISTRASIKECAMATAN_AR_50K_1);
var lyr_ADMINISTRASIKECAMATAN_AR_50K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATAN_AR_50K_1, 
                style: style_ADMINISTRASIKECAMATAN_AR_50K_1,
                popuplayertitle: 'ADMINISTRASIKECAMATAN_AR_50K',
                interactive: true,
                title: '<img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_1.png" /> ADMINISTRASIKECAMATAN_AR_50K'
            });
var format_Titik_Gerai_2 = new ol.format.GeoJSON();
var features_Titik_Gerai_2 = format_Titik_Gerai_2.readFeatures(json_Titik_Gerai_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Titik_Gerai_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Titik_Gerai_2.addFeatures(features_Titik_Gerai_2);
var lyr_Titik_Gerai_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Titik_Gerai_2, 
                style: style_Titik_Gerai_2,
                popuplayertitle: 'Titik_Gerai',
                interactive: true,
    title: 'Titik_Gerai<br />\
    <img src="styles/legend/Titik_Gerai_2_0.png" /> 1<br />\
    <img src="styles/legend/Titik_Gerai_2_1.png" /> 2<br />\
    <img src="styles/legend/Titik_Gerai_2_2.png" /> 3<br />\
    <img src="styles/legend/Titik_Gerai_2_3.png" /> 4<br />\
    <img src="styles/legend/Titik_Gerai_2_4.png" /> 5<br />\
    <img src="styles/legend/Titik_Gerai_2_5.png" /> 6<br />\
    <img src="styles/legend/Titik_Gerai_2_6.png" /> 7<br />\
    <img src="styles/legend/Titik_Gerai_2_7.png" /> 8<br />\
    <img src="styles/legend/Titik_Gerai_2_8.png" /> 9<br />\
    <img src="styles/legend/Titik_Gerai_2_9.png" /> 10<br />\
    <img src="styles/legend/Titik_Gerai_2_10.png" /> 11<br />\
    <img src="styles/legend/Titik_Gerai_2_11.png" /> 12<br />\
    <img src="styles/legend/Titik_Gerai_2_12.png" /> <br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_ADMINISTRASIKECAMATAN_AR_50K_1.setVisible(true);lyr_Titik_Gerai_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_ADMINISTRASIKECAMATAN_AR_50K_1,lyr_Titik_Gerai_2];
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set('fieldAliases', {});
lyr_Titik_Gerai_2.set('fieldAliases', {'id': 'id', 'Nama_Gerai': 'Nama_Gerai', 'Narasumber': 'Narasumber', 'Jabatan': 'Jabatan', 'Alamat': 'Alamat', 'Kelurahan': 'Kelurahan', 'Keterangan': 'Keterangan', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set('fieldImages', {});
lyr_Titik_Gerai_2.set('fieldImages', {'id': 'TextEdit', 'Nama_Gerai': 'TextEdit', 'Narasumber': 'TextEdit', 'Jabatan': 'TextEdit', 'Alamat': 'TextEdit', 'Kelurahan': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_1.set('fieldLabels', {});
lyr_Titik_Gerai_2.set('fieldLabels', {'id': 'no label', 'Nama_Gerai': 'no label', 'Narasumber': 'no label', 'Jabatan': 'no label', 'Alamat': 'no label', 'Kelurahan': 'no label', 'Keterangan': 'no label', });
lyr_Titik_Gerai_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});