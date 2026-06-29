var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Kota_Medan_Join_1 = new ol.format.GeoJSON();
var features_Kota_Medan_Join_1 = format_Kota_Medan_Join_1.readFeatures(json_Kota_Medan_Join_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kota_Medan_Join_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kota_Medan_Join_1.addFeatures(features_Kota_Medan_Join_1);
var lyr_Kota_Medan_Join_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kota_Medan_Join_1, 
                style: style_Kota_Medan_Join_1,
                popuplayertitle: 'Kota_Medan_Join',
                interactive: true,
    title: 'Kota_Medan_Join<br />\
    <img src="styles/legend/Kota_Medan_Join_1_0.png" /> Rendah<br />\
    <img src="styles/legend/Kota_Medan_Join_1_1.png" /> Sedang<br />\
    <img src="styles/legend/Kota_Medan_Join_1_2.png" /> Tinggi<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Kota_Medan_Join_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Kota_Medan_Join_1];
lyr_Kota_Medan_Join_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'FID_1': 'FID_1', 'Kecamatan': 'Kecamatan', 'Penduduk': 'Penduduk', 'Laki_laki': 'Laki_laki', 'Perempuan': 'Perempuan', 'Jumlah': 'Jumlah', 'Islam': 'Islam', 'Kristen': 'Kristen', 'Katolik': 'Katolik', 'Budha': 'Budha', });
lyr_Kota_Medan_Join_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'FID_1': 'TextEdit', 'Kecamatan': 'TextEdit', 'Penduduk': 'TextEdit', 'Laki_laki': 'TextEdit', 'Perempuan': 'TextEdit', 'Jumlah': 'TextEdit', 'Islam': 'TextEdit', 'Kristen': 'TextEdit', 'Katolik': 'TextEdit', 'Budha': 'TextEdit', });
lyr_Kota_Medan_Join_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'FID_1': 'no label', 'Kecamatan': 'no label', 'Penduduk': 'no label', 'Laki_laki': 'no label', 'Perempuan': 'no label', 'Jumlah': 'no label', 'Islam': 'no label', 'Kristen': 'no label', 'Katolik': 'no label', 'Budha': 'no label', });
lyr_Kota_Medan_Join_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});