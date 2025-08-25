var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_kla_1 = new ol.format.GeoJSON();
var features_kla_1 = format_kla_1.readFeatures(json_kla_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kla_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kla_1.addFeatures(features_kla_1);
var lyr_kla_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kla_1, 
                style: style_kla_1,
                popuplayertitle: 'kla',
                interactive: true,
                title: '<img src="styles/legend/kla_1.png" /> kla'
            });
var format_kampala_polling_stations_placeholder_50polling_stations_2 = new ol.format.GeoJSON();
var features_kampala_polling_stations_placeholder_50polling_stations_2 = format_kampala_polling_stations_placeholder_50polling_stations_2.readFeatures(json_kampala_polling_stations_placeholder_50polling_stations_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kampala_polling_stations_placeholder_50polling_stations_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kampala_polling_stations_placeholder_50polling_stations_2.addFeatures(features_kampala_polling_stations_placeholder_50polling_stations_2);
cluster_kampala_polling_stations_placeholder_50polling_stations_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_kampala_polling_stations_placeholder_50polling_stations_2
});
var lyr_kampala_polling_stations_placeholder_50polling_stations_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_kampala_polling_stations_placeholder_50polling_stations_2, 
                style: style_kampala_polling_stations_placeholder_50polling_stations_2,
                popuplayertitle: 'kampala_polling_stations_placeholder_50 — polling_stations',
                interactive: true,
                title: '<img src="styles/legend/kampala_polling_stations_placeholder_50polling_stations_2.png" /> kampala_polling_stations_placeholder_50 — polling_stations'
            });

lyr_OSMStandard_0.setVisible(true);lyr_kla_1.setVisible(true);lyr_kampala_polling_stations_placeholder_50polling_stations_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_kla_1,lyr_kampala_polling_stations_placeholder_50polling_stations_2];
lyr_kla_1.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADM2_EN': 'ADM2_EN', 'ADM2_PCODE': 'ADM2_PCODE', 'ADM2_REF': 'ADM2_REF', 'ADM2ALT1EN': 'ADM2ALT1EN', 'ADM2ALT2EN': 'ADM2ALT2EN', 'ADM1_EN': 'ADM1_EN', 'ADM1_PCODE': 'ADM1_PCODE', 'ADM0_EN': 'ADM0_EN', 'ADM0_PCODE': 'ADM0_PCODE', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', });
lyr_kampala_polling_stations_placeholder_50polling_stations_2.set('fieldAliases', {'fid': 'fid', 'Station_ID': 'Station_ID', 'Station_Name': 'Station_Name', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Agent_name': 'Agent_name', 'Time_Reported': 'Time_Reported', 'Candidate_A_Votes': 'Candidate_A_Votes', 'Candidate_B_Votes': 'Candidate_B_Votes', 'Candidate_C_Votes': 'Candidate_C_Votes', 'Remarks': 'Remarks', 'total_valid': 'total_valid', 'photo_path': 'photo_path', });
lyr_kla_1.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADM2_EN': 'TextEdit', 'ADM2_PCODE': 'TextEdit', 'ADM2_REF': 'TextEdit', 'ADM2ALT1EN': 'TextEdit', 'ADM2ALT2EN': 'TextEdit', 'ADM1_EN': 'TextEdit', 'ADM1_PCODE': 'TextEdit', 'ADM0_EN': 'TextEdit', 'ADM0_PCODE': 'TextEdit', 'date': 'DateTime', 'validOn': 'DateTime', 'validTo': 'DateTime', });
lyr_kampala_polling_stations_placeholder_50polling_stations_2.set('fieldImages', {'fid': 'TextEdit', 'Station_ID': 'TextEdit', 'Station_Name': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Agent_name': 'TextEdit', 'Time_Reported': 'DateTime', 'Candidate_A_Votes': 'TextEdit', 'Candidate_B_Votes': 'TextEdit', 'Candidate_C_Votes': 'TextEdit', 'Remarks': 'TextEdit', 'total_valid': 'TextEdit', 'photo_path': 'TextEdit', });
lyr_kla_1.set('fieldLabels', {'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'ADM2_EN': 'no label', 'ADM2_PCODE': 'no label', 'ADM2_REF': 'no label', 'ADM2ALT1EN': 'no label', 'ADM2ALT2EN': 'no label', 'ADM1_EN': 'no label', 'ADM1_PCODE': 'no label', 'ADM0_EN': 'no label', 'ADM0_PCODE': 'no label', 'date': 'no label', 'validOn': 'no label', 'validTo': 'no label', });
lyr_kampala_polling_stations_placeholder_50polling_stations_2.set('fieldLabels', {'fid': 'no label', 'Station_ID': 'no label', 'Station_Name': 'inline label - visible with data', 'Latitude': 'no label', 'Longitude': 'no label', 'Agent_name': 'header label - visible with data', 'Time_Reported': 'no label', 'Candidate_A_Votes': 'header label - visible with data', 'Candidate_B_Votes': 'no label', 'Candidate_C_Votes': 'no label', 'Remarks': 'no label', 'total_valid': 'no label', 'photo_path': 'no label', });
lyr_kampala_polling_stations_placeholder_50polling_stations_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});