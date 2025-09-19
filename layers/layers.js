ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:7850").setExtent([364470.676483, 6301939.971074, 391217.551445, 6315255.514886]);
var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRISatelliteArcGISWorld_Imagery_1 = new ol.layer.Tile({
            'title': 'ESRI Satellite (ArcGIS/World_Imagery)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Civicandcommunity_2 = new ol.format.GeoJSON();
var features_Civicandcommunity_2 = format_Civicandcommunity_2.readFeatures(json_Civicandcommunity_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Civicandcommunity_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Civicandcommunity_2.addFeatures(features_Civicandcommunity_2);
var lyr_Civicandcommunity_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Civicandcommunity_2, 
                style: style_Civicandcommunity_2,
                popuplayertitle: 'Civic and community',
                interactive: false,
                title: '<img src="styles/legend/Civicandcommunity_2.png" /> Civic and community'
            });
var format_Districtdistributorroad_3 = new ol.format.GeoJSON();
var features_Districtdistributorroad_3 = format_Districtdistributorroad_3.readFeatures(json_Districtdistributorroad_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Districtdistributorroad_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Districtdistributorroad_3.addFeatures(features_Districtdistributorroad_3);
var lyr_Districtdistributorroad_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Districtdistributorroad_3, 
                style: style_Districtdistributorroad_3,
                popuplayertitle: 'District distributor road',
                interactive: false,
                title: '<img src="styles/legend/Districtdistributorroad_3.png" /> District distributor road'
            });
var format_Environmentalconservationreserve_4 = new ol.format.GeoJSON();
var features_Environmentalconservationreserve_4 = format_Environmentalconservationreserve_4.readFeatures(json_Environmentalconservationreserve_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Environmentalconservationreserve_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Environmentalconservationreserve_4.addFeatures(features_Environmentalconservationreserve_4);
var lyr_Environmentalconservationreserve_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Environmentalconservationreserve_4, 
                style: style_Environmentalconservationreserve_4,
                popuplayertitle: 'Environmental conservation reserve',
                interactive: false,
                title: '<img src="styles/legend/Environmentalconservationreserve_4.png" /> Environmental conservation reserve'
            });
var format_Generalfarming_5 = new ol.format.GeoJSON();
var features_Generalfarming_5 = format_Generalfarming_5.readFeatures(json_Generalfarming_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Generalfarming_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Generalfarming_5.addFeatures(features_Generalfarming_5);
var lyr_Generalfarming_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Generalfarming_5, 
                style: style_Generalfarming_5,
                popuplayertitle: 'General farming',
                interactive: false,
                title: '<img src="styles/legend/Generalfarming_5.png" /> General farming'
            });
var format_Generalindustry_6 = new ol.format.GeoJSON();
var features_Generalindustry_6 = format_Generalindustry_6.readFeatures(json_Generalindustry_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Generalindustry_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Generalindustry_6.addFeatures(features_Generalindustry_6);
var lyr_Generalindustry_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Generalindustry_6, 
                style: style_Generalindustry_6,
                popuplayertitle: 'General industry',
                interactive: false,
                title: '<img src="styles/legend/Generalindustry_6.png" /> General industry'
            });
var format_Industrialdevelopment_7 = new ol.format.GeoJSON();
var features_Industrialdevelopment_7 = format_Industrialdevelopment_7.readFeatures(json_Industrialdevelopment_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Industrialdevelopment_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Industrialdevelopment_7.addFeatures(features_Industrialdevelopment_7);
var lyr_Industrialdevelopment_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Industrialdevelopment_7, 
                style: style_Industrialdevelopment_7,
                popuplayertitle: 'Industrial development',
                interactive: false,
                title: '<img src="styles/legend/Industrialdevelopment_7.png" /> Industrial development'
            });
var format_Lightindustry_8 = new ol.format.GeoJSON();
var features_Lightindustry_8 = format_Lightindustry_8.readFeatures(json_Lightindustry_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Lightindustry_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lightindustry_8.addFeatures(features_Lightindustry_8);
var lyr_Lightindustry_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lightindustry_8, 
                style: style_Lightindustry_8,
                popuplayertitle: 'Light industry',
                interactive: false,
                title: '<img src="styles/legend/Lightindustry_8.png" /> Light industry'
            });
var format_Localdistributorroad_9 = new ol.format.GeoJSON();
var features_Localdistributorroad_9 = format_Localdistributorroad_9.readFeatures(json_Localdistributorroad_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Localdistributorroad_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localdistributorroad_9.addFeatures(features_Localdistributorroad_9);
var lyr_Localdistributorroad_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localdistributorroad_9, 
                style: style_Localdistributorroad_9,
                popuplayertitle: 'Local distributor road',
                interactive: false,
                title: '<img src="styles/legend/Localdistributorroad_9.png" /> Local distributor road'
            });
var format_Localroad_10 = new ol.format.GeoJSON();
var features_Localroad_10 = format_Localroad_10.readFeatures(json_Localroad_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Localroad_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localroad_10.addFeatures(features_Localroad_10);
var lyr_Localroad_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localroad_10, 
                style: style_Localroad_10,
                popuplayertitle: 'Local road',
                interactive: false,
                title: '<img src="styles/legend/Localroad_10.png" /> Local road'
            });
var format_Privatecommunitypurposes_11 = new ol.format.GeoJSON();
var features_Privatecommunitypurposes_11 = format_Privatecommunitypurposes_11.readFeatures(json_Privatecommunitypurposes_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Privatecommunitypurposes_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Privatecommunitypurposes_11.addFeatures(features_Privatecommunitypurposes_11);
var lyr_Privatecommunitypurposes_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Privatecommunitypurposes_11, 
                style: style_Privatecommunitypurposes_11,
                popuplayertitle: 'Private community purposes',
                interactive: false,
                title: '<img src="styles/legend/Privatecommunitypurposes_11.png" /> Private community purposes'
            });
var format_Publicopenspace_12 = new ol.format.GeoJSON();
var features_Publicopenspace_12 = format_Publicopenspace_12.readFeatures(json_Publicopenspace_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicopenspace_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicopenspace_12.addFeatures(features_Publicopenspace_12);
var lyr_Publicopenspace_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicopenspace_12, 
                style: style_Publicopenspace_12,
                popuplayertitle: 'Public open space',
                interactive: false,
                title: '<img src="styles/legend/Publicopenspace_12.png" /> Public open space'
            });
var format_Publicpurposes_13 = new ol.format.GeoJSON();
var features_Publicpurposes_13 = format_Publicpurposes_13.readFeatures(json_Publicpurposes_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposes_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposes_13.addFeatures(features_Publicpurposes_13);
var lyr_Publicpurposes_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposes_13, 
                style: style_Publicpurposes_13,
                popuplayertitle: 'Public purposes',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposes_13.png" /> Public purposes'
            });
var format_Regionalcentre_14 = new ol.format.GeoJSON();
var features_Regionalcentre_14 = format_Regionalcentre_14.readFeatures(json_Regionalcentre_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Regionalcentre_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Regionalcentre_14.addFeatures(features_Regionalcentre_14);
var lyr_Regionalcentre_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Regionalcentre_14, 
                style: style_Regionalcentre_14,
                popuplayertitle: 'Regional centre',
                interactive: false,
                title: '<img src="styles/legend/Regionalcentre_14.png" /> Regional centre'
            });
var format_Servicecommercial_15 = new ol.format.GeoJSON();
var features_Servicecommercial_15 = format_Servicecommercial_15.readFeatures(json_Servicecommercial_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Servicecommercial_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Servicecommercial_15.addFeatures(features_Servicecommercial_15);
var lyr_Servicecommercial_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Servicecommercial_15, 
                style: style_Servicecommercial_15,
                popuplayertitle: 'Service commercial',
                interactive: false,
                title: '<img src="styles/legend/Servicecommercial_15.png" /> Service commercial'
            });
var format_Tourism_16 = new ol.format.GeoJSON();
var features_Tourism_16 = format_Tourism_16.readFeatures(json_Tourism_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Tourism_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tourism_16.addFeatures(features_Tourism_16);
var lyr_Tourism_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tourism_16, 
                style: style_Tourism_16,
                popuplayertitle: 'Tourism',
                interactive: false,
                title: '<img src="styles/legend/Tourism_16.png" /> Tourism'
            });
var format_Mixedusecommercial_17 = new ol.format.GeoJSON();
var features_Mixedusecommercial_17 = format_Mixedusecommercial_17.readFeatures(json_Mixedusecommercial_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Mixedusecommercial_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mixedusecommercial_17.addFeatures(features_Mixedusecommercial_17);
var lyr_Mixedusecommercial_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mixedusecommercial_17, 
                style: style_Mixedusecommercial_17,
                popuplayertitle: 'Mixed use commercial',
                interactive: false,
                title: '<img src="styles/legend/Mixedusecommercial_17.png" /> Mixed use commercial'
            });
var format_Rural_18 = new ol.format.GeoJSON();
var features_Rural_18 = format_Rural_18.readFeatures(json_Rural_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Rural_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rural_18.addFeatures(features_Rural_18);
var lyr_Rural_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rural_18, 
                style: style_Rural_18,
                popuplayertitle: 'Rural',
                interactive: false,
                title: '<img src="styles/legend/Rural_18.png" /> Rural'
            });
var format_Districtcentre_19 = new ol.format.GeoJSON();
var features_Districtcentre_19 = format_Districtcentre_19.readFeatures(json_Districtcentre_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Districtcentre_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Districtcentre_19.addFeatures(features_Districtcentre_19);
var lyr_Districtcentre_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Districtcentre_19, 
                style: style_Districtcentre_19,
                popuplayertitle: 'District centre',
                interactive: false,
                title: '<img src="styles/legend/Districtcentre_19.png" /> District centre'
            });
var format_Localcentre_20 = new ol.format.GeoJSON();
var features_Localcentre_20 = format_Localcentre_20.readFeatures(json_Localcentre_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Localcentre_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localcentre_20.addFeatures(features_Localcentre_20);
var lyr_Localcentre_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localcentre_20, 
                style: style_Localcentre_20,
                popuplayertitle: 'Local centre',
                interactive: false,
                title: '<img src="styles/legend/Localcentre_20.png" /> Local centre'
            });
var format_Neighbourhoodcentre_21 = new ol.format.GeoJSON();
var features_Neighbourhoodcentre_21 = format_Neighbourhoodcentre_21.readFeatures(json_Neighbourhoodcentre_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Neighbourhoodcentre_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Neighbourhoodcentre_21.addFeatures(features_Neighbourhoodcentre_21);
var lyr_Neighbourhoodcentre_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Neighbourhoodcentre_21, 
                style: style_Neighbourhoodcentre_21,
                popuplayertitle: 'Neighbourhood centre',
                interactive: false,
                title: '<img src="styles/legend/Neighbourhoodcentre_21.png" /> Neighbourhood centre'
            });
var format_Urbandevelopment_22 = new ol.format.GeoJSON();
var features_Urbandevelopment_22 = format_Urbandevelopment_22.readFeatures(json_Urbandevelopment_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Urbandevelopment_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Urbandevelopment_22.addFeatures(features_Urbandevelopment_22);
var lyr_Urbandevelopment_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Urbandevelopment_22, 
                style: style_Urbandevelopment_22,
                popuplayertitle: 'Urban development',
                interactive: false,
                title: '<img src="styles/legend/Urbandevelopment_22.png" /> Urban development'
            });
var format_MixedUseResidential_23 = new ol.format.GeoJSON();
var features_MixedUseResidential_23 = format_MixedUseResidential_23.readFeatures(json_MixedUseResidential_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_MixedUseResidential_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MixedUseResidential_23.addFeatures(features_MixedUseResidential_23);
var lyr_MixedUseResidential_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MixedUseResidential_23, 
                style: style_MixedUseResidential_23,
                popuplayertitle: 'Mixed Use Residential',
                interactive: false,
                title: '<img src="styles/legend/MixedUseResidential_23.png" /> Mixed Use Residential'
            });
var format_Residential_24 = new ol.format.GeoJSON();
var features_Residential_24 = format_Residential_24.readFeatures(json_Residential_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Residential_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Residential_24.addFeatures(features_Residential_24);
var lyr_Residential_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Residential_24, 
                style: style_Residential_24,
                popuplayertitle: 'Residential',
                interactive: false,
                title: '<img src="styles/legend/Residential_24.png" /> Residential'
            });
var format_WaterwayArea_25 = new ol.format.GeoJSON();
var features_WaterwayArea_25 = format_WaterwayArea_25.readFeatures(json_WaterwayArea_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_WaterwayArea_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaterwayArea_25.addFeatures(features_WaterwayArea_25);
var lyr_WaterwayArea_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaterwayArea_25, 
                style: style_WaterwayArea_25,
                popuplayertitle: 'Waterway Area',
                interactive: false,
                title: '<img src="styles/legend/WaterwayArea_25.png" /> Waterway Area'
            });
var format_Rural_26 = new ol.format.GeoJSON();
var features_Rural_26 = format_Rural_26.readFeatures(json_Rural_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Rural_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rural_26.addFeatures(features_Rural_26);
var lyr_Rural_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rural_26, 
                style: style_Rural_26,
                popuplayertitle: 'Rural',
                interactive: false,
                title: '<img src="styles/legend/Rural_26.png" /> Rural'
            });
var format_Regionalopenspace_27 = new ol.format.GeoJSON();
var features_Regionalopenspace_27 = format_Regionalopenspace_27.readFeatures(json_Regionalopenspace_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Regionalopenspace_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Regionalopenspace_27.addFeatures(features_Regionalopenspace_27);
var lyr_Regionalopenspace_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Regionalopenspace_27, 
                style: style_Regionalopenspace_27,
                popuplayertitle: 'Regional open space',
                interactive: false,
                title: '<img src="styles/legend/Regionalopenspace_27.png" /> Regional open space'
            });
var format_Railways_28 = new ol.format.GeoJSON();
var features_Railways_28 = format_Railways_28.readFeatures(json_Railways_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Railways_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Railways_28.addFeatures(features_Railways_28);
var lyr_Railways_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Railways_28, 
                style: style_Railways_28,
                popuplayertitle: 'Railways',
                interactive: false,
                title: '<img src="styles/legend/Railways_28.png" /> Railways'
            });
var format_Publicpurposesuniversity_29 = new ol.format.GeoJSON();
var features_Publicpurposesuniversity_29 = format_Publicpurposesuniversity_29.readFeatures(json_Publicpurposesuniversity_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposesuniversity_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposesuniversity_29.addFeatures(features_Publicpurposesuniversity_29);
var lyr_Publicpurposesuniversity_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposesuniversity_29, 
                style: style_Publicpurposesuniversity_29,
                popuplayertitle: 'Public purposes - university',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposesuniversity_29.png" /> Public purposes - university'
            });
var format_Publicpurposestechnicalschool_30 = new ol.format.GeoJSON();
var features_Publicpurposestechnicalschool_30 = format_Publicpurposestechnicalschool_30.readFeatures(json_Publicpurposestechnicalschool_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposestechnicalschool_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposestechnicalschool_30.addFeatures(features_Publicpurposestechnicalschool_30);
var lyr_Publicpurposestechnicalschool_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposestechnicalschool_30, 
                style: style_Publicpurposestechnicalschool_30,
                popuplayertitle: 'Public purposes - technical school',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposestechnicalschool_30.png" /> Public purposes - technical school'
            });
var format_Publicpurposesspecialuses_31 = new ol.format.GeoJSON();
var features_Publicpurposesspecialuses_31 = format_Publicpurposesspecialuses_31.readFeatures(json_Publicpurposesspecialuses_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposesspecialuses_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposesspecialuses_31.addFeatures(features_Publicpurposesspecialuses_31);
var lyr_Publicpurposesspecialuses_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposesspecialuses_31, 
                style: style_Publicpurposesspecialuses_31,
                popuplayertitle: 'Public purposes - special uses',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposesspecialuses_31.png" /> Public purposes - special uses'
            });
var format_Publicpurposespublicutilities_32 = new ol.format.GeoJSON();
var features_Publicpurposespublicutilities_32 = format_Publicpurposespublicutilities_32.readFeatures(json_Publicpurposespublicutilities_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposespublicutilities_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposespublicutilities_32.addFeatures(features_Publicpurposespublicutilities_32);
var lyr_Publicpurposespublicutilities_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposespublicutilities_32, 
                style: style_Publicpurposespublicutilities_32,
                popuplayertitle: 'Public purposes - public utilities',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposespublicutilities_32.png" /> Public purposes - public utilities'
            });
var format_Publicpurposesprison_33 = new ol.format.GeoJSON();
var features_Publicpurposesprison_33 = format_Publicpurposesprison_33.readFeatures(json_Publicpurposesprison_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposesprison_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposesprison_33.addFeatures(features_Publicpurposesprison_33);
var lyr_Publicpurposesprison_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposesprison_33, 
                style: style_Publicpurposesprison_33,
                popuplayertitle: 'Public purposes - prison',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposesprison_33.png" /> Public purposes - prison'
            });
var format_Publicpurposeshospital_34 = new ol.format.GeoJSON();
var features_Publicpurposeshospital_34 = format_Publicpurposeshospital_34.readFeatures(json_Publicpurposeshospital_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposeshospital_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposeshospital_34.addFeatures(features_Publicpurposeshospital_34);
var lyr_Publicpurposeshospital_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposeshospital_34, 
                style: style_Publicpurposeshospital_34,
                popuplayertitle: 'Public purposes - hospital',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposeshospital_34.png" /> Public purposes - hospital'
            });
var format_Publicpurposeshighschool_35 = new ol.format.GeoJSON();
var features_Publicpurposeshighschool_35 = format_Publicpurposeshighschool_35.readFeatures(json_Publicpurposeshighschool_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposeshighschool_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposeshighschool_35.addFeatures(features_Publicpurposeshighschool_35);
var lyr_Publicpurposeshighschool_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposeshighschool_35, 
                style: style_Publicpurposeshighschool_35,
                popuplayertitle: 'Public purposes - high school',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposeshighschool_35.png" /> Public purposes - high school'
            });
var format_Publicpurposesairport_36 = new ol.format.GeoJSON();
var features_Publicpurposesairport_36 = format_Publicpurposesairport_36.readFeatures(json_Publicpurposesairport_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Publicpurposesairport_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Publicpurposesairport_36.addFeatures(features_Publicpurposesairport_36);
var lyr_Publicpurposesairport_36 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Publicpurposesairport_36, 
                style: style_Publicpurposesairport_36,
                popuplayertitle: 'Public purposes - airport',
                interactive: false,
                title: '<img src="styles/legend/Publicpurposesairport_36.png" /> Public purposes - airport'
            });
var format_Privaterecreation_37 = new ol.format.GeoJSON();
var features_Privaterecreation_37 = format_Privaterecreation_37.readFeatures(json_Privaterecreation_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Privaterecreation_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Privaterecreation_37.addFeatures(features_Privaterecreation_37);
var lyr_Privaterecreation_37 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Privaterecreation_37, 
                style: style_Privaterecreation_37,
                popuplayertitle: 'Private recreation',
                interactive: false,
                title: '<img src="styles/legend/Privaterecreation_37.png" /> Private recreation'
            });
var format_Primaryregionalroads_38 = new ol.format.GeoJSON();
var features_Primaryregionalroads_38 = format_Primaryregionalroads_38.readFeatures(json_Primaryregionalroads_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Primaryregionalroads_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Primaryregionalroads_38.addFeatures(features_Primaryregionalroads_38);
var lyr_Primaryregionalroads_38 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Primaryregionalroads_38, 
                style: style_Primaryregionalroads_38,
                popuplayertitle: 'Primary regional roads',
                interactive: false,
                title: '<img src="styles/legend/Primaryregionalroads_38.png" /> Primary regional roads'
            });
var format_Portinstallations_39 = new ol.format.GeoJSON();
var features_Portinstallations_39 = format_Portinstallations_39.readFeatures(json_Portinstallations_39, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Portinstallations_39 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Portinstallations_39.addFeatures(features_Portinstallations_39);
var lyr_Portinstallations_39 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Portinstallations_39, 
                style: style_Portinstallations_39,
                popuplayertitle: 'Port installations',
                interactive: false,
                title: '<img src="styles/legend/Portinstallations_39.png" /> Port installations'
            });
var format_Otherregionalroads_40 = new ol.format.GeoJSON();
var features_Otherregionalroads_40 = format_Otherregionalroads_40.readFeatures(json_Otherregionalroads_40, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Otherregionalroads_40 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Otherregionalroads_40.addFeatures(features_Otherregionalroads_40);
var lyr_Otherregionalroads_40 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Otherregionalroads_40, 
                style: style_Otherregionalroads_40,
                popuplayertitle: 'Other regional roads',
                interactive: false,
                title: '<img src="styles/legend/Otherregionalroads_40.png" /> Other regional roads'
            });
var format_Industrialdeferred_41 = new ol.format.GeoJSON();
var features_Industrialdeferred_41 = format_Industrialdeferred_41.readFeatures(json_Industrialdeferred_41, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Industrialdeferred_41 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Industrialdeferred_41.addFeatures(features_Industrialdeferred_41);
var lyr_Industrialdeferred_41 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Industrialdeferred_41, 
                style: style_Industrialdeferred_41,
                popuplayertitle: 'Industrial deferred',
                interactive: false,
                title: '<img src="styles/legend/Industrialdeferred_41.png" /> Industrial deferred'
            });
var format_Regionalcentre_42 = new ol.format.GeoJSON();
var features_Regionalcentre_42 = format_Regionalcentre_42.readFeatures(json_Regionalcentre_42, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Regionalcentre_42 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Regionalcentre_42.addFeatures(features_Regionalcentre_42);
var lyr_Regionalcentre_42 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Regionalcentre_42, 
                style: style_Regionalcentre_42,
                popuplayertitle: 'Regional centre',
                interactive: false,
                title: '<img src="styles/legend/Regionalcentre_42.png" /> Regional centre'
            });
var format_Industrial_43 = new ol.format.GeoJSON();
var features_Industrial_43 = format_Industrial_43.readFeatures(json_Industrial_43, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Industrial_43 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Industrial_43.addFeatures(features_Industrial_43);
var lyr_Industrial_43 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Industrial_43, 
                style: style_Industrial_43,
                popuplayertitle: 'Industrial',
                interactive: false,
                title: '<img src="styles/legend/Industrial_43.png" /> Industrial'
            });
var format_Urban_44 = new ol.format.GeoJSON();
var features_Urban_44 = format_Urban_44.readFeatures(json_Urban_44, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Urban_44 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Urban_44.addFeatures(features_Urban_44);
var lyr_Urban_44 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Urban_44, 
                style: style_Urban_44,
                popuplayertitle: 'Urban',
                interactive: false,
                title: '<img src="styles/legend/Urban_44.png" /> Urban'
            });
var format_Urbandeferred_45 = new ol.format.GeoJSON();
var features_Urbandeferred_45 = format_Urbandeferred_45.readFeatures(json_Urbandeferred_45, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Urbandeferred_45 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Urbandeferred_45.addFeatures(features_Urbandeferred_45);
var lyr_Urbandeferred_45 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Urbandeferred_45, 
                style: style_Urbandeferred_45,
                popuplayertitle: 'Urban deferred',
                interactive: false,
                title: '<img src="styles/legend/Urbandeferred_45.png" /> Urban deferred'
            });
var format_ClearingRegulationsScheduleOneAreas_46 = new ol.format.GeoJSON();
var features_ClearingRegulationsScheduleOneAreas_46 = format_ClearingRegulationsScheduleOneAreas_46.readFeatures(json_ClearingRegulationsScheduleOneAreas_46, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_ClearingRegulationsScheduleOneAreas_46 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ClearingRegulationsScheduleOneAreas_46.addFeatures(features_ClearingRegulationsScheduleOneAreas_46);
var lyr_ClearingRegulationsScheduleOneAreas_46 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ClearingRegulationsScheduleOneAreas_46, 
                style: style_ClearingRegulationsScheduleOneAreas_46,
                popuplayertitle: 'Clearing Regulations Schedule One Areas',
                interactive: false,
                title: '<img src="styles/legend/ClearingRegulationsScheduleOneAreas_46.png" /> Clearing Regulations Schedule One Areas'
            });
var format_CoastalPlanExtents_47 = new ol.format.GeoJSON();
var features_CoastalPlanExtents_47 = format_CoastalPlanExtents_47.readFeatures(json_CoastalPlanExtents_47, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_CoastalPlanExtents_47 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CoastalPlanExtents_47.addFeatures(features_CoastalPlanExtents_47);
var lyr_CoastalPlanExtents_47 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CoastalPlanExtents_47, 
                style: style_CoastalPlanExtents_47,
                popuplayertitle: 'Coastal Plan Extents',
                interactive: false,
                title: '<img src="styles/legend/CoastalPlanExtents_47.png" /> Coastal Plan Extents'
            });
var format_GovernmentSeweragePolicy_48 = new ol.format.GeoJSON();
var features_GovernmentSeweragePolicy_48 = format_GovernmentSeweragePolicy_48.readFeatures(json_GovernmentSeweragePolicy_48, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_GovernmentSeweragePolicy_48 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GovernmentSeweragePolicy_48.addFeatures(features_GovernmentSeweragePolicy_48);
var lyr_GovernmentSeweragePolicy_48 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GovernmentSeweragePolicy_48, 
                style: style_GovernmentSeweragePolicy_48,
                popuplayertitle: 'Government Sewerage Policy',
                interactive: false,
                title: '<img src="styles/legend/GovernmentSeweragePolicy_48.png" /> Government Sewerage Policy'
            });
var format_LandsofInterest_49 = new ol.format.GeoJSON();
var features_LandsofInterest_49 = format_LandsofInterest_49.readFeatures(json_LandsofInterest_49, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_LandsofInterest_49 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LandsofInterest_49.addFeatures(features_LandsofInterest_49);
var lyr_LandsofInterest_49 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LandsofInterest_49, 
                style: style_LandsofInterest_49,
                popuplayertitle: 'Lands of Interest',
                interactive: false,
                title: '<img src="styles/legend/LandsofInterest_49.png" /> Lands of Interest'
            });
var format_LegislatedLandsandWaters_50 = new ol.format.GeoJSON();
var features_LegislatedLandsandWaters_50 = format_LegislatedLandsandWaters_50.readFeatures(json_LegislatedLandsandWaters_50, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_LegislatedLandsandWaters_50 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LegislatedLandsandWaters_50.addFeatures(features_LegislatedLandsandWaters_50);
var lyr_LegislatedLandsandWaters_50 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LegislatedLandsandWaters_50, 
                style: style_LegislatedLandsandWaters_50,
                popuplayertitle: 'Legislated Lands and Waters',
                interactive: false,
                title: '<img src="styles/legend/LegislatedLandsandWaters_50.png" /> Legislated Lands and Waters'
            });
var format_NativeVegetationExtent_51 = new ol.format.GeoJSON();
var features_NativeVegetationExtent_51 = format_NativeVegetationExtent_51.readFeatures(json_NativeVegetationExtent_51, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_NativeVegetationExtent_51 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NativeVegetationExtent_51.addFeatures(features_NativeVegetationExtent_51);
var lyr_NativeVegetationExtent_51 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NativeVegetationExtent_51, 
                style: style_NativeVegetationExtent_51,
                popuplayertitle: 'Native Vegetation Extent',
                interactive: false,
                title: '<img src="styles/legend/NativeVegetationExtent_51.png" /> Native Vegetation Extent'
            });
var format_BushFireProneAreas_52 = new ol.format.GeoJSON();
var features_BushFireProneAreas_52 = format_BushFireProneAreas_52.readFeatures(json_BushFireProneAreas_52, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_BushFireProneAreas_52 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BushFireProneAreas_52.addFeatures(features_BushFireProneAreas_52);
var lyr_BushFireProneAreas_52 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BushFireProneAreas_52, 
                style: style_BushFireProneAreas_52,
                popuplayertitle: 'Bush Fire Prone Areas',
                interactive: false,
                title: '<img src="styles/legend/BushFireProneAreas_52.png" /> Bush Fire Prone Areas'
            });
var format_StatePlanningPolicyTransportNoiseCorridor_53 = new ol.format.GeoJSON();
var features_StatePlanningPolicyTransportNoiseCorridor_53 = format_StatePlanningPolicyTransportNoiseCorridor_53.readFeatures(json_StatePlanningPolicyTransportNoiseCorridor_53, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_StatePlanningPolicyTransportNoiseCorridor_53 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StatePlanningPolicyTransportNoiseCorridor_53.addFeatures(features_StatePlanningPolicyTransportNoiseCorridor_53);
var lyr_StatePlanningPolicyTransportNoiseCorridor_53 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StatePlanningPolicyTransportNoiseCorridor_53, 
                style: style_StatePlanningPolicyTransportNoiseCorridor_53,
                popuplayertitle: 'State Planning Policy Transport Noise Corridor',
                interactive: false,
                title: '<img src="styles/legend/StatePlanningPolicyTransportNoiseCorridor_53.png" /> State Planning Policy Transport Noise Corridor'
            });
var format_AboriginalCulturalHeritageHistoric_54 = new ol.format.GeoJSON();
var features_AboriginalCulturalHeritageHistoric_54 = format_AboriginalCulturalHeritageHistoric_54.readFeatures(json_AboriginalCulturalHeritageHistoric_54, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_AboriginalCulturalHeritageHistoric_54 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AboriginalCulturalHeritageHistoric_54.addFeatures(features_AboriginalCulturalHeritageHistoric_54);
var lyr_AboriginalCulturalHeritageHistoric_54 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AboriginalCulturalHeritageHistoric_54, 
                style: style_AboriginalCulturalHeritageHistoric_54,
                popuplayertitle: 'Aboriginal Cultural Heritage Historic',
                interactive: false,
                title: '<img src="styles/legend/AboriginalCulturalHeritageHistoric_54.png" /> Aboriginal Cultural Heritage Historic'
            });
var format_AboriginalCulturalHeritageLodged_55 = new ol.format.GeoJSON();
var features_AboriginalCulturalHeritageLodged_55 = format_AboriginalCulturalHeritageLodged_55.readFeatures(json_AboriginalCulturalHeritageLodged_55, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_AboriginalCulturalHeritageLodged_55 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AboriginalCulturalHeritageLodged_55.addFeatures(features_AboriginalCulturalHeritageLodged_55);
var lyr_AboriginalCulturalHeritageLodged_55 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AboriginalCulturalHeritageLodged_55, 
                style: style_AboriginalCulturalHeritageLodged_55,
                popuplayertitle: 'Aboriginal Cultural Heritage Lodged',
                interactive: false,
                title: '<img src="styles/legend/AboriginalCulturalHeritageLodged_55.png" /> Aboriginal Cultural Heritage Lodged'
            });
var format_AboriginalCulturalHeritageRegister_56 = new ol.format.GeoJSON();
var features_AboriginalCulturalHeritageRegister_56 = format_AboriginalCulturalHeritageRegister_56.readFeatures(json_AboriginalCulturalHeritageRegister_56, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_AboriginalCulturalHeritageRegister_56 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AboriginalCulturalHeritageRegister_56.addFeatures(features_AboriginalCulturalHeritageRegister_56);
var lyr_AboriginalCulturalHeritageRegister_56 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AboriginalCulturalHeritageRegister_56, 
                style: style_AboriginalCulturalHeritageRegister_56,
                popuplayertitle: 'Aboriginal Cultural Heritage Register',
                interactive: false,
                title: '<img src="styles/legend/AboriginalCulturalHeritageRegister_56.png" /> Aboriginal Cultural Heritage Register'
            });
var format_AcidSulfateSoilRisk_57 = new ol.format.GeoJSON();
var features_AcidSulfateSoilRisk_57 = format_AcidSulfateSoilRisk_57.readFeatures(json_AcidSulfateSoilRisk_57, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_AcidSulfateSoilRisk_57 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AcidSulfateSoilRisk_57.addFeatures(features_AcidSulfateSoilRisk_57);
var lyr_AcidSulfateSoilRisk_57 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AcidSulfateSoilRisk_57, 
                style: style_AcidSulfateSoilRisk_57,
                popuplayertitle: 'Acid Sulfate Soil Risk',
                interactive: false,
                title: '<img src="styles/legend/AcidSulfateSoilRisk_57.png" /> Acid Sulfate Soil Risk'
            });
var format_Floodfringe_58 = new ol.format.GeoJSON();
var features_Floodfringe_58 = format_Floodfringe_58.readFeatures(json_Floodfringe_58, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Floodfringe_58 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Floodfringe_58.addFeatures(features_Floodfringe_58);
var lyr_Floodfringe_58 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Floodfringe_58, 
                style: style_Floodfringe_58,
                popuplayertitle: 'Flood fringe',
                interactive: false,
                title: '<img src="styles/legend/Floodfringe_58.png" /> Flood fringe'
            });
var format_MiningTenements_59 = new ol.format.GeoJSON();
var features_MiningTenements_59 = format_MiningTenements_59.readFeatures(json_MiningTenements_59, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_MiningTenements_59 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MiningTenements_59.addFeatures(features_MiningTenements_59);
var lyr_MiningTenements_59 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MiningTenements_59, 
                style: style_MiningTenements_59,
                popuplayertitle: 'Mining Tenements',
                interactive: false,
                title: '<img src="styles/legend/MiningTenements_59.png" /> Mining Tenements'
            });
var format_10metrecontours_60 = new ol.format.GeoJSON();
var features_10metrecontours_60 = format_10metrecontours_60.readFeatures(json_10metrecontours_60, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_10metrecontours_60 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_10metrecontours_60.addFeatures(features_10metrecontours_60);
var lyr_10metrecontours_60 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_10metrecontours_60, 
                style: style_10metrecontours_60,
                popuplayertitle: '10 metre contours',
                interactive: false,
                title: '<img src="styles/legend/10metrecontours_60.png" /> 10 metre contours'
            });
var format_2metrecontours_61 = new ol.format.GeoJSON();
var features_2metrecontours_61 = format_2metrecontours_61.readFeatures(json_2metrecontours_61, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_2metrecontours_61 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2metrecontours_61.addFeatures(features_2metrecontours_61);
var lyr_2metrecontours_61 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2metrecontours_61, 
                style: style_2metrecontours_61,
                popuplayertitle: '2 metre contours',
                interactive: false,
                title: '<img src="styles/legend/2metrecontours_61.png" /> 2 metre contours'
            });
var format_APAssessmentProgram_62 = new ol.format.GeoJSON();
var features_APAssessmentProgram_62 = format_APAssessmentProgram_62.readFeatures(json_APAssessmentProgram_62, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_APAssessmentProgram_62 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_APAssessmentProgram_62.addFeatures(features_APAssessmentProgram_62);
var lyr_APAssessmentProgram_62 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_APAssessmentProgram_62, 
                style: style_APAssessmentProgram_62,
                popuplayertitle: 'AP - Assessment Program',
                interactive: false,
                title: '<img src="styles/legend/APAssessmentProgram_62.png" /> AP - Assessment Program'
            });
var format_FWFloodway_63 = new ol.format.GeoJSON();
var features_FWFloodway_63 = format_FWFloodway_63.readFeatures(json_FWFloodway_63, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_FWFloodway_63 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FWFloodway_63.addFeatures(features_FWFloodway_63);
var lyr_FWFloodway_63 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FWFloodway_63, 
                style: style_FWFloodway_63,
                popuplayertitle: 'FW - Floodway',
                interactive: false,
                title: '<img src="styles/legend/FWFloodway_63.png" /> FW - Floodway'
            });
var format_HAHeritageAgreements_64 = new ol.format.GeoJSON();
var features_HAHeritageAgreements_64 = format_HAHeritageAgreements_64.readFeatures(json_HAHeritageAgreements_64, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_HAHeritageAgreements_64 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HAHeritageAgreements_64.addFeatures(features_HAHeritageAgreements_64);
var lyr_HAHeritageAgreements_64 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HAHeritageAgreements_64, 
                style: style_HAHeritageAgreements_64,
                popuplayertitle: 'HA - Heritage Agreements',
                interactive: false,
                title: '<img src="styles/legend/HAHeritageAgreements_64.png" /> HA - Heritage Agreements'
            });
var format_HAHeritageArea_65 = new ol.format.GeoJSON();
var features_HAHeritageArea_65 = format_HAHeritageArea_65.readFeatures(json_HAHeritageArea_65, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_HAHeritageArea_65 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HAHeritageArea_65.addFeatures(features_HAHeritageArea_65);
var lyr_HAHeritageArea_65 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HAHeritageArea_65, 
                style: style_HAHeritageArea_65,
                popuplayertitle: 'HA - Heritage Area',
                interactive: false,
                title: '<img src="styles/legend/HAHeritageArea_65.png" /> HA - Heritage Area'
            });
var format_HLHeritageList_66 = new ol.format.GeoJSON();
var features_HLHeritageList_66 = format_HLHeritageList_66.readFeatures(json_HLHeritageList_66, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_HLHeritageList_66 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HLHeritageList_66.addFeatures(features_HLHeritageList_66);
var lyr_HLHeritageList_66 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HLHeritageList_66, 
                style: style_HLHeritageList_66,
                popuplayertitle: 'HL - Heritage List',
                interactive: false,
                title: '<img src="styles/legend/HLHeritageList_66.png" /> HL - Heritage List'
            });
var format_LSLocalSurvey_67 = new ol.format.GeoJSON();
var features_LSLocalSurvey_67 = format_LSLocalSurvey_67.readFeatures(json_LSLocalSurvey_67, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_LSLocalSurvey_67 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LSLocalSurvey_67.addFeatures(features_LSLocalSurvey_67);
var lyr_LSLocalSurvey_67 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LSLocalSurvey_67, 
                style: style_LSLocalSurvey_67,
                popuplayertitle: 'LS - Local Survey',
                interactive: false,
                title: '<img src="styles/legend/LSLocalSurvey_67.png" /> LS - Local Survey'
            });
var format_POProtectionOrder_68 = new ol.format.GeoJSON();
var features_POProtectionOrder_68 = format_POProtectionOrder_68.readFeatures(json_POProtectionOrder_68, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_POProtectionOrder_68 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POProtectionOrder_68.addFeatures(features_POProtectionOrder_68);
var lyr_POProtectionOrder_68 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POProtectionOrder_68, 
                style: style_POProtectionOrder_68,
                popuplayertitle: 'PO - Protection Order',
                interactive: false,
                title: '<img src="styles/legend/POProtectionOrder_68.png" /> PO - Protection Order'
            });
var format_RSSARegionSchemeSpecialAreas_69 = new ol.format.GeoJSON();
var features_RSSARegionSchemeSpecialAreas_69 = format_RSSARegionSchemeSpecialAreas_69.readFeatures(json_RSSARegionSchemeSpecialAreas_69, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_RSSARegionSchemeSpecialAreas_69 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RSSARegionSchemeSpecialAreas_69.addFeatures(features_RSSARegionSchemeSpecialAreas_69);
var lyr_RSSARegionSchemeSpecialAreas_69 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RSSARegionSchemeSpecialAreas_69, 
                style: style_RSSARegionSchemeSpecialAreas_69,
                popuplayertitle: 'RSSA - Region Scheme Special Areas',
                interactive: false,
                title: '<img src="styles/legend/RSSARegionSchemeSpecialAreas_69.png" /> RSSA - Region Scheme Special Areas'
            });
var format_SRStateRegister_70 = new ol.format.GeoJSON();
var features_SRStateRegister_70 = format_SRStateRegister_70.readFeatures(json_SRStateRegister_70, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_SRStateRegister_70 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SRStateRegister_70.addFeatures(features_SRStateRegister_70);
var lyr_SRStateRegister_70 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SRStateRegister_70, 
                style: style_SRStateRegister_70,
                popuplayertitle: 'SR - State Register',
                interactive: false,
                title: '<img src="styles/legend/SRStateRegister_70.png" /> SR - State Register'
            });
var format_WaterwaysBuffered_71 = new ol.format.GeoJSON();
var features_WaterwaysBuffered_71 = format_WaterwaysBuffered_71.readFeatures(json_WaterwaysBuffered_71, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_WaterwaysBuffered_71 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaterwaysBuffered_71.addFeatures(features_WaterwaysBuffered_71);
var lyr_WaterwaysBuffered_71 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaterwaysBuffered_71, 
                style: style_WaterwaysBuffered_71,
                popuplayertitle: 'Waterways Buffered',
                interactive: false,
                title: '<img src="styles/legend/WaterwaysBuffered_71.png" /> Waterways Buffered'
            });
var format_GlenIrisDistrictStructurePlanEast_72 = new ol.format.GeoJSON();
var features_GlenIrisDistrictStructurePlanEast_72 = format_GlenIrisDistrictStructurePlanEast_72.readFeatures(json_GlenIrisDistrictStructurePlanEast_72, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_GlenIrisDistrictStructurePlanEast_72 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GlenIrisDistrictStructurePlanEast_72.addFeatures(features_GlenIrisDistrictStructurePlanEast_72);
var lyr_GlenIrisDistrictStructurePlanEast_72 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GlenIrisDistrictStructurePlanEast_72, 
                style: style_GlenIrisDistrictStructurePlanEast_72,
                popuplayertitle: 'Glen Iris District Structure Plan (East)',
                interactive: false,
                title: '<img src="styles/legend/GlenIrisDistrictStructurePlanEast_72.png" /> Glen Iris District Structure Plan (East)'
            });
var format_TuartBrookLocalStructurePlan_73 = new ol.format.GeoJSON();
var features_TuartBrookLocalStructurePlan_73 = format_TuartBrookLocalStructurePlan_73.readFeatures(json_TuartBrookLocalStructurePlan_73, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_TuartBrookLocalStructurePlan_73 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TuartBrookLocalStructurePlan_73.addFeatures(features_TuartBrookLocalStructurePlan_73);
var lyr_TuartBrookLocalStructurePlan_73 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TuartBrookLocalStructurePlan_73, 
                style: style_TuartBrookLocalStructurePlan_73,
                popuplayertitle: 'Tuart Brook Local Structure Plan',
                interactive: false,
                title: '<img src="styles/legend/TuartBrookLocalStructurePlan_73.png" /> Tuart Brook Local Structure Plan'
            });
var lyr_GlenIrisDistrictStructurePlanEast_74 = new ol.layer.Image({
                            opacity: 1,
                            title: 'Glen Iris District Structure Plan (East)',
                            
                            
                            source: new ol.source.ImageStatic({
                                url: "./layers/GlenIrisDistrictStructurePlanEast_74.png",
                                attributions: ' ',
                                projection: 'EPSG:3857',
                                alwaysInRange: true,
                                imageExtent: [12875803.887648, -3942154.037019, 12880096.083905, -3938981.042052]
                            })
                        });
var lyr_TuartBrookLocalStructurePlan_75 = new ol.layer.Image({
                            opacity: 1,
                            title: 'Tuart Brook Local Structure Plan',
                            
                            
                            source: new ol.source.ImageStatic({
                                url: "./layers/TuartBrookLocalStructurePlan_75.png",
                                attributions: ' ',
                                projection: 'EPSG:3857',
                                alwaysInRange: true,
                                imageExtent: [12872085.410117, -3946424.878788, 12873677.472197, -3945167.706396]
                            })
                        });
var format_Unzoned_76 = new ol.format.GeoJSON();
var features_Unzoned_76 = format_Unzoned_76.readFeatures(json_Unzoned_76, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Unzoned_76 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Unzoned_76.addFeatures(features_Unzoned_76);
var lyr_Unzoned_76 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Unzoned_76, 
                style: style_Unzoned_76,
                popuplayertitle: 'Unzoned',
                interactive: false,
                title: '<img src="styles/legend/Unzoned_76.png" /> Unzoned'
            });
var format_Rezone_77 = new ol.format.GeoJSON();
var features_Rezone_77 = format_Rezone_77.readFeatures(json_Rezone_77, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Rezone_77 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rezone_77.addFeatures(features_Rezone_77);
var lyr_Rezone_77 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rezone_77, 
                style: style_Rezone_77,
                popuplayertitle: 'Rezone',
                interactive: false,
                title: '<img src="styles/legend/Rezone_77.png" /> Rezone'
            });
var format_Zoned_78 = new ol.format.GeoJSON();
var features_Zoned_78 = format_Zoned_78.readFeatures(json_Zoned_78, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Zoned_78 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zoned_78.addFeatures(features_Zoned_78);
var lyr_Zoned_78 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zoned_78, 
                style: style_Zoned_78,
                popuplayertitle: 'Zoned',
                interactive: false,
                title: '<img src="styles/legend/Zoned_78.png" /> Zoned'
            });
var format_Suburb_79 = new ol.format.GeoJSON();
var features_Suburb_79 = format_Suburb_79.readFeatures(json_Suburb_79, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Suburb_79 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Suburb_79.addFeatures(features_Suburb_79);
var lyr_Suburb_79 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Suburb_79, 
                style: style_Suburb_79,
                popuplayertitle: 'Suburb',
                interactive: false,
                title: '<img src="styles/legend/Suburb_79.png" /> Suburb'
            });
var format_LGA_80 = new ol.format.GeoJSON();
var features_LGA_80 = format_LGA_80.readFeatures(json_LGA_80, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_LGA_80 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LGA_80.addFeatures(features_LGA_80);
var lyr_LGA_80 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LGA_80, 
                style: style_LGA_80,
                popuplayertitle: 'LGA',
                interactive: false,
                title: '<img src="styles/legend/LGA_80.png" /> LGA'
            });
var format_Estate_81 = new ol.format.GeoJSON();
var features_Estate_81 = format_Estate_81.readFeatures(json_Estate_81, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_Estate_81 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Estate_81.addFeatures(features_Estate_81);
var lyr_Estate_81 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Estate_81, 
                style: style_Estate_81,
                popuplayertitle: 'Estate',
                interactive: true,
                title: '<img src="styles/legend/Estate_81.png" /> Estate'
            });
var format_MajorLandowner_82 = new ol.format.GeoJSON();
var features_MajorLandowner_82 = format_MajorLandowner_82.readFeatures(json_MajorLandowner_82, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_MajorLandowner_82 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MajorLandowner_82.addFeatures(features_MajorLandowner_82);
var lyr_MajorLandowner_82 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MajorLandowner_82, 
                style: style_MajorLandowner_82,
                popuplayertitle: 'Major Landowner',
                interactive: false,
                title: '<img src="styles/legend/MajorLandowner_82.png" /> Major Landowner'
            });
var format_EstateLabel_83 = new ol.format.GeoJSON();
var features_EstateLabel_83 = format_EstateLabel_83.readFeatures(json_EstateLabel_83, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_EstateLabel_83 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EstateLabel_83.addFeatures(features_EstateLabel_83);
var lyr_EstateLabel_83 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EstateLabel_83, 
                style: style_EstateLabel_83,
                popuplayertitle: 'Estate Label',
                interactive: false,
                title: '<img src="styles/legend/EstateLabel_83.png" /> Estate Label'
            });
var format_ParcelAttributesLabel_84 = new ol.format.GeoJSON();
var features_ParcelAttributesLabel_84 = format_ParcelAttributesLabel_84.readFeatures(json_ParcelAttributesLabel_84, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:7850'});
var jsonSource_ParcelAttributesLabel_84 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParcelAttributesLabel_84.addFeatures(features_ParcelAttributesLabel_84);
var lyr_ParcelAttributesLabel_84 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParcelAttributesLabel_84, 
                style: style_ParcelAttributesLabel_84,
                popuplayertitle: 'Parcel Attributes Label',
                interactive: false,
                title: '<img src="styles/legend/ParcelAttributesLabel_84.png" /> Parcel Attributes Label'
            });
var group_LabelSwitch = new ol.layer.Group({
                                layers: [lyr_EstateLabel_83,lyr_ParcelAttributesLabel_84,],
                                fold: "open",
                                title: 'Label Switch'});
var group_Administrative = new ol.layer.Group({
                                layers: [lyr_Suburb_79,lyr_LGA_80,lyr_Estate_81,lyr_MajorLandowner_82,],
                                fold: "open",
                                title: 'Administrative'});
var group_ParcelBoundaries = new ol.layer.Group({
                                layers: [lyr_Unzoned_76,lyr_Rezone_77,lyr_Zoned_78,],
                                fold: "open",
                                title: 'Parcel Boundaries'});
var group_PSP = new ol.layer.Group({
                                layers: [lyr_GlenIrisDistrictStructurePlanEast_74,lyr_TuartBrookLocalStructurePlan_75,],
                                fold: "open",
                                title: 'PSP'});
var group_GrowthAreaBoundaries = new ol.layer.Group({
                                layers: [lyr_GlenIrisDistrictStructurePlanEast_72,lyr_TuartBrookLocalStructurePlan_73,],
                                fold: "open",
                                title: 'Growth Area Boundaries'});
var group_NDHDeductedOverlays = new ol.layer.Group({
                                layers: [lyr_APAssessmentProgram_62,lyr_FWFloodway_63,lyr_HAHeritageAgreements_64,lyr_HAHeritageArea_65,lyr_HLHeritageList_66,lyr_LSLocalSurvey_67,lyr_POProtectionOrder_68,lyr_RSSARegionSchemeSpecialAreas_69,lyr_SRStateRegister_70,lyr_WaterwaysBuffered_71,],
                                fold: "open",
                                title: 'NDH Deducted Overlays'});
var group_NotetoDueDiligence = new ol.layer.Group({
                                layers: [lyr_BushFireProneAreas_52,lyr_StatePlanningPolicyTransportNoiseCorridor_53,lyr_AboriginalCulturalHeritageHistoric_54,lyr_AboriginalCulturalHeritageLodged_55,lyr_AboriginalCulturalHeritageRegister_56,lyr_AcidSulfateSoilRisk_57,lyr_Floodfringe_58,lyr_MiningTenements_59,lyr_10metrecontours_60,lyr_2metrecontours_61,],
                                fold: "open",
                                title: 'Note to Due Diligence'});
var group_OtherLayers = new ol.layer.Group({
                                layers: [lyr_ClearingRegulationsScheduleOneAreas_46,lyr_CoastalPlanExtents_47,lyr_GovernmentSeweragePolicy_48,lyr_LandsofInterest_49,lyr_LegislatedLandsandWaters_50,lyr_NativeVegetationExtent_51,],
                                fold: "open",
                                title: 'Other Layers'});
var group_MRSZoned = new ol.layer.Group({
                                layers: [lyr_Urban_44,lyr_Urbandeferred_45,],
                                fold: "open",
                                title: 'MRS Zoned'});
var group_MRSUnzoned = new ol.layer.Group({
                                layers: [lyr_WaterwayArea_25,lyr_Rural_26,lyr_Regionalopenspace_27,lyr_Railways_28,lyr_Publicpurposesuniversity_29,lyr_Publicpurposestechnicalschool_30,lyr_Publicpurposesspecialuses_31,lyr_Publicpurposespublicutilities_32,lyr_Publicpurposesprison_33,lyr_Publicpurposeshospital_34,lyr_Publicpurposeshighschool_35,lyr_Publicpurposesairport_36,lyr_Privaterecreation_37,lyr_Primaryregionalroads_38,lyr_Portinstallations_39,lyr_Otherregionalroads_40,lyr_Industrialdeferred_41,lyr_Regionalcentre_42,lyr_Industrial_43,],
                                fold: "open",
                                title: 'MRS Unzoned'});
var group_LPSZoned = new ol.layer.Group({
                                layers: [lyr_Districtcentre_19,lyr_Localcentre_20,lyr_Neighbourhoodcentre_21,lyr_Urbandevelopment_22,lyr_MixedUseResidential_23,lyr_Residential_24,],
                                fold: "open",
                                title: 'LPS Zoned'});
var group_LPSUnzoned = new ol.layer.Group({
                                layers: [lyr_Civicandcommunity_2,lyr_Districtdistributorroad_3,lyr_Environmentalconservationreserve_4,lyr_Generalfarming_5,lyr_Generalindustry_6,lyr_Industrialdevelopment_7,lyr_Lightindustry_8,lyr_Localdistributorroad_9,lyr_Localroad_10,lyr_Privatecommunitypurposes_11,lyr_Publicopenspace_12,lyr_Publicpurposes_13,lyr_Regionalcentre_14,lyr_Servicecommercial_15,lyr_Tourism_16,lyr_Mixedusecommercial_17,lyr_Rural_18,],
                                fold: "open",
                                title: 'LPS Unzoned'});
var group_BaseLayers = new ol.layer.Group({
                                layers: [lyr_GoogleMaps_0,lyr_ESRISatelliteArcGISWorld_Imagery_1,],
                                fold: "open",
                                title: 'Base Layers'});

lyr_GoogleMaps_0.setVisible(false);lyr_ESRISatelliteArcGISWorld_Imagery_1.setVisible(true);lyr_Civicandcommunity_2.setVisible(false);lyr_Districtdistributorroad_3.setVisible(false);lyr_Environmentalconservationreserve_4.setVisible(false);lyr_Generalfarming_5.setVisible(false);lyr_Generalindustry_6.setVisible(false);lyr_Industrialdevelopment_7.setVisible(false);lyr_Lightindustry_8.setVisible(false);lyr_Localdistributorroad_9.setVisible(false);lyr_Localroad_10.setVisible(false);lyr_Privatecommunitypurposes_11.setVisible(false);lyr_Publicopenspace_12.setVisible(false);lyr_Publicpurposes_13.setVisible(false);lyr_Regionalcentre_14.setVisible(false);lyr_Servicecommercial_15.setVisible(false);lyr_Tourism_16.setVisible(false);lyr_Mixedusecommercial_17.setVisible(false);lyr_Rural_18.setVisible(false);lyr_Districtcentre_19.setVisible(false);lyr_Localcentre_20.setVisible(false);lyr_Neighbourhoodcentre_21.setVisible(false);lyr_Urbandevelopment_22.setVisible(false);lyr_MixedUseResidential_23.setVisible(false);lyr_Residential_24.setVisible(false);lyr_WaterwayArea_25.setVisible(false);lyr_Rural_26.setVisible(false);lyr_Regionalopenspace_27.setVisible(false);lyr_Railways_28.setVisible(false);lyr_Publicpurposesuniversity_29.setVisible(false);lyr_Publicpurposestechnicalschool_30.setVisible(false);lyr_Publicpurposesspecialuses_31.setVisible(false);lyr_Publicpurposespublicutilities_32.setVisible(false);lyr_Publicpurposesprison_33.setVisible(false);lyr_Publicpurposeshospital_34.setVisible(false);lyr_Publicpurposeshighschool_35.setVisible(false);lyr_Publicpurposesairport_36.setVisible(false);lyr_Privaterecreation_37.setVisible(false);lyr_Primaryregionalroads_38.setVisible(false);lyr_Portinstallations_39.setVisible(false);lyr_Otherregionalroads_40.setVisible(false);lyr_Industrialdeferred_41.setVisible(false);lyr_Regionalcentre_42.setVisible(false);lyr_Industrial_43.setVisible(false);lyr_Urban_44.setVisible(false);lyr_Urbandeferred_45.setVisible(false);lyr_ClearingRegulationsScheduleOneAreas_46.setVisible(false);lyr_CoastalPlanExtents_47.setVisible(false);lyr_GovernmentSeweragePolicy_48.setVisible(false);lyr_LandsofInterest_49.setVisible(false);lyr_LegislatedLandsandWaters_50.setVisible(false);lyr_NativeVegetationExtent_51.setVisible(false);lyr_BushFireProneAreas_52.setVisible(false);lyr_StatePlanningPolicyTransportNoiseCorridor_53.setVisible(false);lyr_AboriginalCulturalHeritageHistoric_54.setVisible(false);lyr_AboriginalCulturalHeritageLodged_55.setVisible(false);lyr_AboriginalCulturalHeritageRegister_56.setVisible(false);lyr_AcidSulfateSoilRisk_57.setVisible(false);lyr_Floodfringe_58.setVisible(false);lyr_MiningTenements_59.setVisible(false);lyr_10metrecontours_60.setVisible(false);lyr_2metrecontours_61.setVisible(false);lyr_APAssessmentProgram_62.setVisible(false);lyr_FWFloodway_63.setVisible(false);lyr_HAHeritageAgreements_64.setVisible(false);lyr_HAHeritageArea_65.setVisible(false);lyr_HLHeritageList_66.setVisible(false);lyr_LSLocalSurvey_67.setVisible(false);lyr_POProtectionOrder_68.setVisible(false);lyr_RSSARegionSchemeSpecialAreas_69.setVisible(false);lyr_SRStateRegister_70.setVisible(false);lyr_WaterwaysBuffered_71.setVisible(false);lyr_GlenIrisDistrictStructurePlanEast_72.setVisible(true);lyr_TuartBrookLocalStructurePlan_73.setVisible(true);lyr_GlenIrisDistrictStructurePlanEast_74.setVisible(true);lyr_TuartBrookLocalStructurePlan_75.setVisible(true);lyr_Unzoned_76.setVisible(true);lyr_Rezone_77.setVisible(true);lyr_Zoned_78.setVisible(true);lyr_Suburb_79.setVisible(true);lyr_LGA_80.setVisible(true);lyr_Estate_81.setVisible(false);lyr_MajorLandowner_82.setVisible(false);lyr_EstateLabel_83.setVisible(false);lyr_ParcelAttributesLabel_84.setVisible(true);
var layersList = [group_BaseLayers,group_LPSUnzoned,group_LPSZoned,group_MRSUnzoned,group_MRSZoned,group_OtherLayers,group_NotetoDueDiligence,group_NDHDeductedOverlays,group_GrowthAreaBoundaries,group_PSP,group_ParcelBoundaries,group_Administrative,group_LabelSwitch];
lyr_Civicandcommunity_2.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Districtdistributorroad_3.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Environmentalconservationreserve_4.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Generalfarming_5.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Generalindustry_6.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Industrialdevelopment_7.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Lightindustry_8.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Localdistributorroad_9.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Localroad_10.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Privatecommunitypurposes_11.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Publicopenspace_12.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Publicpurposes_13.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Regionalcentre_14.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Servicecommercial_15.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Tourism_16.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Mixedusecommercial_17.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Rural_18.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Districtcentre_19.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Localcentre_20.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Neighbourhoodcentre_21.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Urbandevelopment_22.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_MixedUseResidential_23.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_Residential_24.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'zone_numbe': 'Zone number', 'zone': 'zone', 'add_label': 'Additional use label', 'rest_label': 'Restricted use label', 'specadd_la': 'Special additional use label', 'special_la': 'Special label', 'label': 'label', 'label_desc': 'Label description', 'gazettal_d': 'Gazettal date', 'scheme_nam': 'Scheme name', 'lga': 'lga', 'scheme_no': 'Scheme number', 'LGA_NAME': 'LGA_NAME', });
lyr_WaterwayArea_25.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Rural_26.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Regionalopenspace_27.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Railways_28.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposesuniversity_29.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposestechnicalschool_30.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposesspecialuses_31.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposespublicutilities_32.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposesprison_33.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposeshospital_34.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposeshighschool_35.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Publicpurposesairport_36.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Privaterecreation_37.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Primaryregionalroads_38.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Portinstallations_39.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Otherregionalroads_40.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Industrialdeferred_41.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Regionalcentre_42.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Industrial_43.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Urban_44.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_Urbandeferred_45.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'label': 'label', 'rs_class': 'rs_class', 'reg_scheme': 'reg_scheme', });
lyr_ClearingRegulationsScheduleOneAreas_46.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'schedule1_': 'schedule1_', 'st_area(sh': 'st_area(sh', 'st_perimet': 'st_perimet', 'LGA_NAME': 'LGA_NAME', });
lyr_CoastalPlanExtents_47.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'planid': 'planid', 'plan_name': 'plan_name', 'plan_title': 'plan_title', 'plan_date': 'plan_date', 'plan_type': 'plan_type', 'author': 'author', 'summary': 'summary', 'status': 'status', 'study_area': 'study_area', 'region': 'region', 'comments': 'comments', 'LGA_NAME': 'LGA_NAME', });
lyr_GovernmentSeweragePolicy_48.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'layer': 'layer', 'feature_ty': 'feature_ty', 'feature_na': 'feature_na', 'label': 'label', 'policy_num': 'policy_num', 'LGA_NAME': 'LGA_NAME', });
lyr_LandsofInterest_49.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'loi_pin': 'loi_pin', 'loi_poly_a': 'loi_poly_a', 'loi_identi': 'loi_identi', 'loi_regno': 'loi_regno', 'loi_tenure': 'loi_tenure', 'loi_act': 'loi_act', 'loi_catego': 'loi_catego', 'loi_notes': 'loi_notes', 'loi_prprie': 'loi_prprie', 'LGA_NAME': 'LGA_NAME', });
lyr_LegislatedLandsandWaters_50.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'leg_pin': 'leg_pin', 'leg_poly_a': 'leg_poly_a', 'leg_class': 'leg_class', 'leg_identi': 'leg_identi', 'leg_purpos': 'leg_purpos', 'leg_vestin': 'leg_vestin', 'leg_name': 'leg_name', 'leg_name_s': 'leg_name_s', 'leg_iucn': 'leg_iucn', 'leg_tenure': 'leg_tenure', 'leg_act': 'leg_act', 'leg_catego': 'leg_catego', 'leg_notes': 'leg_notes', 'leg_agreem': 'leg_agreem', 'leg_classi': 'leg_classi', 'leg_regno': 'leg_regno', 'LGA_NAME': 'LGA_NAME', });
lyr_NativeVegetationExtent_51.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'id': 'id', 'poly_area': 'poly_area', 'capture_scale': 'capture_scale', 'orthophoto': 'orthophoto', 'comments': 'comments', });
lyr_BushFireProneAreas_52.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'lga': 'lga', 'designatio': 'designatio', 'type': 'type', 'designat_1': 'designat_1', 'st_area(sh': 'st_area(sh', 'st_perimet': 'st_perimet', 'LGA_NAME': 'LGA_NAME', });
lyr_StatePlanningPolicyTransportNoiseCorridor_53.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'layer': 'layer', 'feature_type': 'feature_type', 'feature_name': 'feature_name', 'label': 'label', 'policy_number': 'policy_number', 'LGA_NAME': 'LGA_NAME', });
lyr_AboriginalCulturalHeritageHistoric_54.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'ach_identi': 'ach_identi', 'name': 'name', 'place_stat': 'place_stat', 'place_type': 'place_type', 'region': 'region', 'culturally': 'culturally', 'cultural_1': 'cultural_1', 'restricted': 'restricted', 'boundary_r': 'boundary_r', 'knowledge_': 'knowledge_', 'legacy_id': 'legacy_id', 'boundary_l': 'boundary_l', 'objectid': 'objectid', 'st_area(sh': 'st_area(sh', 'st_perimet': 'st_perimet', 'LGA_NAME': 'LGA_NAME', });
lyr_AboriginalCulturalHeritageLodged_55.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'ach_identi': 'ach_identi', 'name': 'name', 'place_stat': 'place_stat', 'place_type': 'place_type', 'region': 'region', 'culturally': 'culturally', 'cultural_1': 'cultural_1', 'restricted': 'restricted', 'boundary_r': 'boundary_r', 'knowledge_': 'knowledge_', 'legacy_id': 'legacy_id', 'boundary_l': 'boundary_l', 'objectid': 'objectid', 'st_area(sh': 'st_area(sh', 'st_perimet': 'st_perimet', 'LGA_NAME': 'LGA_NAME', });
lyr_AboriginalCulturalHeritageRegister_56.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'ach_identi': 'ach_identi', 'name': 'name', 'place_stat': 'place_stat', 'place_type': 'place_type', 'region': 'region', 'culturally': 'culturally', 'cultural_1': 'cultural_1', 'restricted': 'restricted', 'boundary_r': 'boundary_r', 'knowledge_': 'knowledge_', 'legacy_id': 'legacy_id', 'boundary_l': 'boundary_l', 'objectid': 'objectid', 'st_area(sh': 'st_area(sh', 'st_perimet': 'st_perimet', 'LGA_NAME': 'LGA_NAME', });
lyr_AcidSulfateSoilRisk_57.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'createdate': 'createdate', 'capture': 'capture', 'riskclass': 'riskclass', 'risk_categ': 'risk_categ', 'natcode': 'natcode', 'LGA_NAME': 'LGA_NAME', });
lyr_Floodfringe_58.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'ext_type': 'ext_type', 'status': 'status', 'start_date': 'start_date', 'location': 'location', 'vert_datum': 'vert_datum', 'date_check': 'date_check', 'source': 'source', 'comments': 'comments', 'ufi': 'ufi', 'crt_date': 'crt_date', 'src_date': 'src_date', 'edit_by': 'edit_by', 'auth_by': 'auth_by', 'cap_meth': 'cap_meth', 'cap_scale': 'cap_scale', 'online': 'online', 'LGA_NAME': 'LGA_NAME', });
lyr_MiningTenements_59.set('fieldAliases', {'fid': 'fid', 'oid': 'oid', 'gid': 'gid', 'tenid': 'tenid', 'type': 'type', 'survstatus': 'survstatus', 'tenstatus': 'tenstatus', 'holdercnt': 'holdercnt', 'holder1': 'holder1', 'addr1': 'addr1', 'holder2': 'holder2', 'addr2': 'addr2', 'holder3': 'holder3', 'addr3': 'addr3', 'holder4': 'holder4', 'addr4': 'addr4', 'holder5': 'holder5', 'addr5': 'addr5', 'holder6': 'holder6', 'addr6': 'addr6', 'holder7': 'holder7', 'addr7': 'addr7', 'holder8': 'holder8', 'addr8': 'addr8', 'holder9': 'holder9', 'addr9': 'addr9', 'fmt_tenid': 'fmt_tenid', 'legal_area': 'legal_area', 'unit_of_me': 'unit_of_me', 'special_in': 'special_in', 'extract_da': 'extract_da', 'grantdate': 'grantdate', 'granttime': 'granttime', 'startdate': 'startdate', 'starttime': 'starttime', 'enddate': 'enddate', 'endtime': 'endtime', 'st_area(the_geom)': 'st_area(the_geom)', 'st_perimeter(the_geom)': 'st_perimeter(the_geom)', 'LGA_NAME': 'LGA_NAME', });
lyr_10metrecontours_60.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'id': 'id', 'elevation': 'elevation', 'LGA_NAME': 'LGA_NAME', });
lyr_2metrecontours_61.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'elevation_m': 'elevation_m', 'LGA_NAME': 'LGA_NAME', });
lyr_APAssessmentProgram_62.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'place_no': 'place_no', 'place_name': 'place_name', 'location': 'location', 'lga': 'lga', 'her_record': 'her_record', 'date_modif': 'date_modif', 'cluster': 'cluster', 'more_info': 'more_info', });
lyr_FWFloodway_63.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'ext_type': 'ext_type', 'status': 'status', 'start_date': 'start_date', 'location': 'location', 'vert_datum': 'vert_datum', 'date_check': 'date_check', 'source': 'source', 'comments': 'comments', 'ufi': 'ufi', 'crt_date': 'crt_date', 'src_date': 'src_date', 'edit_by': 'edit_by', 'auth_by': 'auth_by', 'cap_meth': 'cap_meth', 'cap_scale': 'cap_scale', 'online': 'online', 'LGA_NAME': 'LGA_NAME', });
lyr_HAHeritageAgreements_64.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'place_no': 'place_no', 'place_name': 'place_name', 'location': 'location', 'lga': 'lga', 'her_record': 'her_record', 'date_modif': 'date_modif', 'cluster': 'cluster', 'more_info': 'more_info', });
lyr_HAHeritageArea_65.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'place_no': 'place_no', 'place_name': 'place_name', 'location': 'location', 'lga': 'lga', 'more_info': 'more_info', 'shape_leng': 'shape_leng', 'st_area(sh': 'st_area(sh', 'st_perimet': 'st_perimet', });
lyr_HLHeritageList_66.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'place_no': 'place_no', 'place_name': 'place_name', 'location': 'location', 'lga': 'lga', 'more_info': 'more_info', 'shape_leng': 'shape_leng', 'st_area(sh': 'st_area(sh', 'st_perimet': 'st_perimet', });
lyr_LSLocalSurvey_67.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'place_no': 'place_no', 'place_name': 'place_name', 'location': 'location', 'lga': 'lga', 'her_record': 'her_record', 'date_modif': 'date_modif', 'cluster': 'cluster', 'more_info': 'more_info', });
lyr_POProtectionOrder_68.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'place_no': 'place_no', 'place_name': 'place_name', 'location': 'location', 'lga': 'lga', 'her_record': 'her_record', 'date_modif': 'date_modif', 'cluster': 'cluster', 'more_info': 'more_info', });
lyr_RSSARegionSchemeSpecialAreas_69.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'rs_code': 'rs_code', 'descriptio': 'descriptio', 'site_no': 'site_no', 'label': 'label', 'reg_scheme': 'reg_scheme', 'LGA_NAME': 'LGA_NAME', });
lyr_SRStateRegister_70.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'place_no': 'place_no', 'place_name': 'place_name', 'location': 'location', 'lga': 'lga', 'her_record': 'her_record', 'date_modif': 'date_modif', 'cluster': 'cluster', 'more_info': 'more_info', });
lyr_WaterwaysBuffered_71.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', });
lyr_GlenIrisDistrictStructurePlanEast_72.set('fieldAliases', {'id': 'id', });
lyr_TuartBrookLocalStructurePlan_73.set('fieldAliases', {'id': 'id', });
lyr_Unzoned_76.set('fieldAliases', {'fid': 'fid', 'Suburb': 'Suburb', 'Address': 'Address', 'Current Zone': 'Current Zone', 'Gross HA': 'Gross HA', 'NDH': 'NDH', 'Zoned / Rezone': 'Zoned / Rezone', });
lyr_Rezone_77.set('fieldAliases', {'fid': 'fid', 'Suburb': 'Suburb', 'Address': 'Address', 'Gross HA': 'Gross HA', 'Current Zone': 'Current Zone', });
lyr_Zoned_78.set('fieldAliases', {'fid': 'fid', 'PARCEL': 'PARCEL', 'Address': 'Address', 'Zoned / Rezone': 'Zoned / Rezone', 'Current Zone': 'Current Zone', 'Strategy': 'Strategy', 'Strat Link': 'Strat Link', 'Suburb': 'Suburb', 'Overlays': 'Overlays', 'Gross HA': 'Gross HA', 'NDH': 'NDH', 'Lot Yield @ 15Dw/Ha': 'Lot Yield @ 15Dw/Ha', 'VALLUE @ 467m2': 'VALLUE @ 467m2', 'Market Value (20%DM)': 'Market Value (20%DM)', 'Current RLP': 'Current RLP', 'Current OPC': 'Current OPC', 'Market Value (30%DM)': 'Market Value (30%DM)', 'Market Value (25%DM)': 'Market Value (25%DM)', 'Market Value (15%DM)': 'Market Value (15%DM)', 'Market Value (12%DM)': 'Market Value (12%DM)', 'Market Value (10%DM)': 'Market Value (10%DM)', 'Last Sold Price': 'Last Sold Price', 'Last Sold Date': 'Last Sold Date', 'OWNERSHIP': 'OWNERSHIP', 'Estate Status': 'Estate Status', 'Developer': 'Developer', 'Vendor Company': 'Vendor Company', 'Vendor Names': 'Vendor Names', 'Vendor Mobiles': 'Vendor Mobiles', 'Vendor Emails': 'Vendor Emails', 'Vendor Addresses': 'Vendor Addresses', 'Major Landowner': 'Major Landowner', 'Lead Link': 'Lead Link', });
lyr_Suburb_79.set('fieldAliases', {'fid': 'fid', 'SAL_CODE21': 'SAL_CODE21', 'Suburb': 'Suburb', 'STE_CODE21': 'STE_CODE21', 'STE_NAME21': 'STE_NAME21', 'AUS_CODE21': 'AUS_CODE21', 'AUS_NAME21': 'AUS_NAME21', 'AREASQKM21': 'AREASQKM21', 'LOCI_URI21': 'LOCI_URI21', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_LGA_80.set('fieldAliases', {'fid': 'fid', 'LGA_CODE24': 'LGA_CODE24', 'LGA_NAME24': 'LGA_NAME24', 'STE_CODE21': 'STE_CODE21', 'STE_NAME21': 'STE_NAME21', 'AUS_CODE21': 'AUS_CODE21', 'AUS_NAME21': 'AUS_NAME21', 'AREASQKM': 'AREASQKM', 'LOCI_URI21': 'LOCI_URI21', });
lyr_Estate_81.set('fieldAliases', {'fid': 'fid', 'Estate Name': 'Estate Name', 'Estate Status': 'Estate Status', 'No of Lots': 'No of Lots', 'Developer': 'Developer', 'LGA': 'LGA', });
lyr_MajorLandowner_82.set('fieldAliases', {'fid': 'fid', 'PARCEL': 'PARCEL', 'Address': 'Address', 'Strategy': 'Strategy', 'Strat Link': 'Strat Link', 'Zoned / Rezone': 'Zoned / Rezone', 'Suburb': 'Suburb', 'Gross HA': 'Gross HA', 'NDH': 'NDH', 'Last Sold Price': 'Last Sold Price', 'Last Sold Date': 'Last Sold Date', 'Current Zone': 'Current Zone', 'Overlays': 'Overlays', 'Value @ 467m2': 'Value @ 467m2', 'Current RLP': 'Current RLP', 'Current OPC': 'Current OPC', 'Market Value (30%DM)': 'Market Value (30%DM)', 'Market Value (25%DM)': 'Market Value (25%DM)', 'Market Value (20%DM)': 'Market Value (20%DM)', 'Market Value (15%DM)': 'Market Value (15%DM)', 'Market Value (12%DM)': 'Market Value (12%DM)', 'Market Value (10%DM)': 'Market Value (10%DM)', 'Lot Yield @ 15Dw/Ha': 'Lot Yield @ 15Dw/Ha', 'OWNERSHIP': 'OWNERSHIP', 'Vendor Company': 'Vendor Company', 'Vendor Names': 'Vendor Names', 'Vendor Mobiles': 'Vendor Mobiles', 'Vendor Emails': 'Vendor Emails', 'Vendor Addresses': 'Vendor Addresses', 'Major Landowner': 'Major Landowner', 'Estate Status': 'Estate Status', 'Developer': 'Developer', 'Lead Link': 'Lead Link', });
lyr_EstateLabel_83.set('fieldAliases', {'fid': 'fid', 'Estate Name': 'Estate Name', 'Estate Status': 'Estate Status', 'No of Lots': 'No of Lots', 'Developer': 'Developer', 'LGA': 'LGA', });
lyr_ParcelAttributesLabel_84.set('fieldAliases', {'fid': 'fid', 'PARCEL': 'PARCEL', 'Address': 'Address', 'Strategy': 'Strategy', 'Strat Link': 'Strat Link', 'Zoned / Rezone': 'Zoned / Rezone', 'Suburb': 'Suburb', 'Gross HA': 'Gross HA', 'NDH': 'NDH', 'Last Sold Price': 'Last Sold Price', 'Last Sold Date': 'Last Sold Date', 'Current Zone': 'Current Zone', 'Overlays': 'Overlays', 'Value @ 467m2': 'Value @ 467m2', 'Current RLP': 'Current RLP', 'Current OPC': 'Current OPC', 'Market Value (30%DM)': 'Market Value (30%DM)', 'Market Value (25%DM)': 'Market Value (25%DM)', 'Market Value (20%DM)': 'Market Value (20%DM)', 'Market Value (15%DM)': 'Market Value (15%DM)', 'Market Value (12%DM)': 'Market Value (12%DM)', 'Market Value (10%DM)': 'Market Value (10%DM)', 'Lot Yield @ 15Dw/Ha': 'Lot Yield @ 15Dw/Ha', 'OWNERSHIP': 'OWNERSHIP', 'Vendor Company': 'Vendor Company', 'Vendor Names': 'Vendor Names', 'Vendor Mobiles': 'Vendor Mobiles', 'Vendor Emails': 'Vendor Emails', 'Vendor Addresses': 'Vendor Addresses', 'Major Landowner': 'Major Landowner', 'Estate Status': 'Estate Status', 'Developer': 'Developer', 'Lead Link': 'Lead Link', 'Unique ID': 'Unique ID', });
lyr_Civicandcommunity_2.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Districtdistributorroad_3.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Environmentalconservationreserve_4.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Generalfarming_5.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Generalindustry_6.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Industrialdevelopment_7.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Lightindustry_8.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Localdistributorroad_9.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Localroad_10.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Privatecommunitypurposes_11.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Publicopenspace_12.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Publicpurposes_13.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Regionalcentre_14.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Servicecommercial_15.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Tourism_16.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Mixedusecommercial_17.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Rural_18.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Districtcentre_19.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Localcentre_20.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Neighbourhoodcentre_21.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Urbandevelopment_22.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_MixedUseResidential_23.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Residential_24.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'zone_numbe': 'TextEdit', 'zone': 'TextEdit', 'add_label': 'TextEdit', 'rest_label': 'TextEdit', 'specadd_la': 'TextEdit', 'special_la': 'TextEdit', 'label': 'TextEdit', 'label_desc': 'TextEdit', 'gazettal_d': 'DateTime', 'scheme_nam': 'TextEdit', 'lga': 'TextEdit', 'scheme_no': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_WaterwayArea_25.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Rural_26.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Regionalopenspace_27.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Railways_28.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposesuniversity_29.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposestechnicalschool_30.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposesspecialuses_31.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposespublicutilities_32.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposesprison_33.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposeshospital_34.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposeshighschool_35.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Publicpurposesairport_36.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Privaterecreation_37.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Primaryregionalroads_38.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Portinstallations_39.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Otherregionalroads_40.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Industrialdeferred_41.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Regionalcentre_42.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Industrial_43.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Urban_44.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_Urbandeferred_45.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'rs_code': 'TextEdit', 'descriptio': 'TextEdit', 'label': 'TextEdit', 'rs_class': 'TextEdit', 'reg_scheme': 'TextEdit', });
lyr_ClearingRegulationsScheduleOneAreas_46.set('fieldImages', {'fid': '', 'objectid': '', 'schedule1_': '', 'st_area(sh': '', 'st_perimet': '', 'LGA_NAME': '', });
lyr_CoastalPlanExtents_47.set('fieldImages', {'fid': '', 'objectid': '', 'planid': '', 'plan_name': '', 'plan_title': '', 'plan_date': '', 'plan_type': '', 'author': '', 'summary': '', 'status': '', 'study_area': '', 'region': '', 'comments': '', 'LGA_NAME': '', });
lyr_GovernmentSeweragePolicy_48.set('fieldImages', {'fid': '', 'objectid': '', 'layer': '', 'feature_ty': '', 'feature_na': '', 'label': '', 'policy_num': '', 'LGA_NAME': '', });
lyr_LandsofInterest_49.set('fieldImages', {'fid': '', 'objectid': '', 'loi_pin': '', 'loi_poly_a': '', 'loi_identi': '', 'loi_regno': '', 'loi_tenure': '', 'loi_act': '', 'loi_catego': '', 'loi_notes': '', 'loi_prprie': '', 'LGA_NAME': '', });
lyr_LegislatedLandsandWaters_50.set('fieldImages', {'fid': '', 'objectid': '', 'leg_pin': '', 'leg_poly_a': '', 'leg_class': '', 'leg_identi': '', 'leg_purpos': '', 'leg_vestin': '', 'leg_name': '', 'leg_name_s': '', 'leg_iucn': '', 'leg_tenure': '', 'leg_act': '', 'leg_catego': '', 'leg_notes': '', 'leg_agreem': '', 'leg_classi': '', 'leg_regno': '', 'LGA_NAME': '', });
lyr_NativeVegetationExtent_51.set('fieldImages', {'fid': '', 'objectid': '', 'id': '', 'poly_area': '', 'capture_scale': '', 'orthophoto': '', 'comments': '', });
lyr_BushFireProneAreas_52.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'lga': 'TextEdit', 'designatio': 'TextEdit', 'type': 'TextEdit', 'designat_1': 'TextEdit', 'st_area(sh': 'TextEdit', 'st_perimet': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_StatePlanningPolicyTransportNoiseCorridor_53.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'layer': 'TextEdit', 'feature_type': 'TextEdit', 'feature_name': 'TextEdit', 'label': 'TextEdit', 'policy_number': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_AboriginalCulturalHeritageHistoric_54.set('fieldImages', {'fid': '', 'id': '', 'ach_identi': '', 'name': '', 'place_stat': '', 'place_type': '', 'region': '', 'culturally': '', 'cultural_1': '', 'restricted': '', 'boundary_r': '', 'knowledge_': '', 'legacy_id': '', 'boundary_l': '', 'objectid': '', 'st_area(sh': '', 'st_perimet': '', 'LGA_NAME': '', });
lyr_AboriginalCulturalHeritageLodged_55.set('fieldImages', {'fid': '', 'id': '', 'ach_identi': '', 'name': '', 'place_stat': '', 'place_type': '', 'region': '', 'culturally': '', 'cultural_1': '', 'restricted': '', 'boundary_r': '', 'knowledge_': '', 'legacy_id': '', 'boundary_l': '', 'objectid': '', 'st_area(sh': '', 'st_perimet': '', 'LGA_NAME': '', });
lyr_AboriginalCulturalHeritageRegister_56.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'ach_identi': 'TextEdit', 'name': 'TextEdit', 'place_stat': 'TextEdit', 'place_type': 'TextEdit', 'region': 'TextEdit', 'culturally': 'TextEdit', 'cultural_1': 'TextEdit', 'restricted': 'TextEdit', 'boundary_r': 'TextEdit', 'knowledge_': 'TextEdit', 'legacy_id': 'TextEdit', 'boundary_l': 'TextEdit', 'objectid': 'TextEdit', 'st_area(sh': 'TextEdit', 'st_perimet': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_AcidSulfateSoilRisk_57.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'createdate': 'TextEdit', 'capture': 'TextEdit', 'riskclass': 'TextEdit', 'risk_categ': 'TextEdit', 'natcode': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_Floodfringe_58.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'ext_type': 'TextEdit', 'status': 'TextEdit', 'start_date': 'DateTime', 'location': 'TextEdit', 'vert_datum': 'TextEdit', 'date_check': 'DateTime', 'source': 'TextEdit', 'comments': 'TextEdit', 'ufi': 'TextEdit', 'crt_date': 'DateTime', 'src_date': 'DateTime', 'edit_by': 'TextEdit', 'auth_by': 'TextEdit', 'cap_meth': 'TextEdit', 'cap_scale': 'TextEdit', 'online': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_MiningTenements_59.set('fieldImages', {'fid': '', 'oid': '', 'gid': '', 'tenid': '', 'type': '', 'survstatus': '', 'tenstatus': '', 'holdercnt': '', 'holder1': '', 'addr1': '', 'holder2': '', 'addr2': '', 'holder3': '', 'addr3': '', 'holder4': '', 'addr4': '', 'holder5': '', 'addr5': '', 'holder6': '', 'addr6': '', 'holder7': '', 'addr7': '', 'holder8': '', 'addr8': '', 'holder9': '', 'addr9': '', 'fmt_tenid': '', 'legal_area': '', 'unit_of_me': '', 'special_in': '', 'extract_da': '', 'grantdate': '', 'granttime': '', 'startdate': '', 'starttime': '', 'enddate': '', 'endtime': '', 'st_area(the_geom)': '', 'st_perimeter(the_geom)': '', 'LGA_NAME': '', });
lyr_10metrecontours_60.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'id': 'TextEdit', 'elevation': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_2metrecontours_61.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'elevation_m': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_APAssessmentProgram_62.set('fieldImages', {'fid': '', 'objectid': '', 'place_no': '', 'place_name': '', 'location': '', 'lga': '', 'her_record': '', 'date_modif': '', 'cluster': '', 'more_info': '', });
lyr_FWFloodway_63.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'ext_type': 'TextEdit', 'status': 'TextEdit', 'start_date': 'TextEdit', 'location': 'TextEdit', 'vert_datum': 'TextEdit', 'date_check': 'TextEdit', 'source': 'TextEdit', 'comments': 'TextEdit', 'ufi': 'TextEdit', 'crt_date': 'TextEdit', 'src_date': 'TextEdit', 'edit_by': 'TextEdit', 'auth_by': 'TextEdit', 'cap_meth': 'TextEdit', 'cap_scale': 'TextEdit', 'online': 'TextEdit', 'LGA_NAME': 'TextEdit', });
lyr_HAHeritageAgreements_64.set('fieldImages', {'fid': '', 'objectid': '', 'place_no': '', 'place_name': '', 'location': '', 'lga': '', 'her_record': '', 'date_modif': '', 'cluster': '', 'more_info': '', });
lyr_HAHeritageArea_65.set('fieldImages', {'fid': '', 'objectid': '', 'place_no': '', 'place_name': '', 'location': '', 'lga': '', 'more_info': '', 'shape_leng': '', 'st_area(sh': '', 'st_perimet': '', });
lyr_HLHeritageList_66.set('fieldImages', {'fid': '', 'objectid': '', 'place_no': '', 'place_name': '', 'location': '', 'lga': '', 'more_info': '', 'shape_leng': '', 'st_area(sh': '', 'st_perimet': '', });
lyr_LSLocalSurvey_67.set('fieldImages', {'fid': '', 'objectid': '', 'place_no': '', 'place_name': '', 'location': '', 'lga': '', 'her_record': '', 'date_modif': '', 'cluster': '', 'more_info': '', });
lyr_POProtectionOrder_68.set('fieldImages', {'fid': '', 'objectid': '', 'place_no': '', 'place_name': '', 'location': '', 'lga': '', 'her_record': '', 'date_modif': '', 'cluster': '', 'more_info': '', });
lyr_RSSARegionSchemeSpecialAreas_69.set('fieldImages', {'fid': '', 'objectid': '', 'rs_code': '', 'descriptio': '', 'site_no': '', 'label': '', 'reg_scheme': '', 'LGA_NAME': '', });
lyr_SRStateRegister_70.set('fieldImages', {'fid': '', 'objectid': '', 'place_no': '', 'place_name': '', 'location': '', 'lga': '', 'her_record': '', 'date_modif': '', 'cluster': '', 'more_info': '', });
lyr_WaterwaysBuffered_71.set('fieldImages', {'fid': '', 'DN': '', });
lyr_GlenIrisDistrictStructurePlanEast_72.set('fieldImages', {'id': 'TextEdit', });
lyr_TuartBrookLocalStructurePlan_73.set('fieldImages', {'id': 'TextEdit', });
lyr_Unzoned_76.set('fieldImages', {'fid': 'TextEdit', 'Suburb': 'TextEdit', 'Address': 'TextEdit', 'Current Zone': 'TextEdit', 'Gross HA': 'TextEdit', 'NDH': 'TextEdit', 'Zoned / Rezone': 'TextEdit', });
lyr_Rezone_77.set('fieldImages', {'fid': 'TextEdit', 'Suburb': 'TextEdit', 'Address': 'TextEdit', 'Gross HA': 'TextEdit', 'Current Zone': 'TextEdit', });
lyr_Zoned_78.set('fieldImages', {'fid': '', 'PARCEL': '', 'Address': '', 'Zoned / Rezone': '', 'Current Zone': '', 'Strategy': '', 'Strat Link': '', 'Suburb': '', 'Overlays': '', 'Gross HA': '', 'NDH': '', 'Lot Yield @ 15Dw/Ha': '', 'VALLUE @ 467m2': '', 'Market Value (20%DM)': '', 'Current RLP': '', 'Current OPC': '', 'Market Value (30%DM)': '', 'Market Value (25%DM)': '', 'Market Value (15%DM)': '', 'Market Value (12%DM)': '', 'Market Value (10%DM)': '', 'Last Sold Price': '', 'Last Sold Date': '', 'OWNERSHIP': '', 'Estate Status': '', 'Developer': '', 'Vendor Company': '', 'Vendor Names': '', 'Vendor Mobiles': '', 'Vendor Emails': '', 'Vendor Addresses': '', 'Major Landowner': '', 'Lead Link': '', });
lyr_Suburb_79.set('fieldImages', {'fid': 'TextEdit', 'SAL_CODE21': 'TextEdit', 'Suburb': 'TextEdit', 'STE_CODE21': 'TextEdit', 'STE_NAME21': 'TextEdit', 'AUS_CODE21': 'TextEdit', 'AUS_NAME21': 'TextEdit', 'AREASQKM21': 'TextEdit', 'LOCI_URI21': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_LGA_80.set('fieldImages', {'fid': 'TextEdit', 'LGA_CODE24': 'TextEdit', 'LGA_NAME24': 'TextEdit', 'STE_CODE21': 'TextEdit', 'STE_NAME21': 'TextEdit', 'AUS_CODE21': 'TextEdit', 'AUS_NAME21': 'TextEdit', 'AREASQKM': 'TextEdit', 'LOCI_URI21': 'TextEdit', });
lyr_Estate_81.set('fieldImages', {'fid': 'TextEdit', 'Estate Name': 'TextEdit', 'Estate Status': 'TextEdit', 'No of Lots': 'TextEdit', 'Developer': 'TextEdit', 'LGA': 'TextEdit', });
lyr_MajorLandowner_82.set('fieldImages', {'fid': '', 'PARCEL': '', 'Address': '', 'Strategy': '', 'Strat Link': '', 'Zoned / Rezone': '', 'Suburb': '', 'Gross HA': '', 'NDH': '', 'Last Sold Price': '', 'Last Sold Date': '', 'Current Zone': '', 'Overlays': '', 'Value @ 467m2': '', 'Current RLP': '', 'Current OPC': '', 'Market Value (30%DM)': '', 'Market Value (25%DM)': '', 'Market Value (20%DM)': '', 'Market Value (15%DM)': '', 'Market Value (12%DM)': '', 'Market Value (10%DM)': '', 'Lot Yield @ 15Dw/Ha': '', 'OWNERSHIP': '', 'Vendor Company': '', 'Vendor Names': '', 'Vendor Mobiles': '', 'Vendor Emails': '', 'Vendor Addresses': '', 'Major Landowner': '', 'Estate Status': '', 'Developer': '', 'Lead Link': '', });
lyr_EstateLabel_83.set('fieldImages', {'fid': 'TextEdit', 'Estate Name': '', 'Estate Status': '', 'No of Lots': '', 'Developer': 'TextEdit', 'LGA': 'TextEdit', });
lyr_ParcelAttributesLabel_84.set('fieldImages', {'fid': 'TextEdit', 'PARCEL': 'TextEdit', 'Address': 'TextEdit', 'Strategy': 'TextEdit', 'Strat Link': 'TextEdit', 'Zoned / Rezone': 'TextEdit', 'Suburb': 'TextEdit', 'Gross HA': 'TextEdit', 'NDH': 'TextEdit', 'Last Sold Price': 'TextEdit', 'Last Sold Date': 'TextEdit', 'Current Zone': 'TextEdit', 'Overlays': 'TextEdit', 'Value @ 467m2': 'TextEdit', 'Current RLP': 'TextEdit', 'Current OPC': 'TextEdit', 'Market Value (30%DM)': 'TextEdit', 'Market Value (25%DM)': 'TextEdit', 'Market Value (20%DM)': 'TextEdit', 'Market Value (15%DM)': 'TextEdit', 'Market Value (12%DM)': 'TextEdit', 'Market Value (10%DM)': 'TextEdit', 'Lot Yield @ 15Dw/Ha': 'TextEdit', 'OWNERSHIP': 'TextEdit', 'Vendor Company': 'TextEdit', 'Vendor Names': 'TextEdit', 'Vendor Mobiles': 'TextEdit', 'Vendor Emails': 'TextEdit', 'Vendor Addresses': 'TextEdit', 'Major Landowner': 'TextEdit', 'Estate Status': 'TextEdit', 'Developer': 'TextEdit', 'Lead Link': 'TextEdit', 'Unique ID': 'TextEdit', });
lyr_Civicandcommunity_2.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Districtdistributorroad_3.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Environmentalconservationreserve_4.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Generalfarming_5.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Generalindustry_6.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Industrialdevelopment_7.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Lightindustry_8.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Localdistributorroad_9.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Localroad_10.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Privatecommunitypurposes_11.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Publicopenspace_12.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Publicpurposes_13.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Regionalcentre_14.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Servicecommercial_15.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Tourism_16.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Mixedusecommercial_17.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Rural_18.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Districtcentre_19.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Localcentre_20.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Neighbourhoodcentre_21.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Urbandevelopment_22.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_MixedUseResidential_23.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Residential_24.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'zone_numbe': 'hidden field', 'zone': 'hidden field', 'add_label': 'hidden field', 'rest_label': 'hidden field', 'specadd_la': 'hidden field', 'special_la': 'hidden field', 'label': 'hidden field', 'label_desc': 'hidden field', 'gazettal_d': 'hidden field', 'scheme_nam': 'hidden field', 'lga': 'hidden field', 'scheme_no': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_WaterwayArea_25.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Rural_26.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Regionalopenspace_27.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Railways_28.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposesuniversity_29.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposestechnicalschool_30.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposesspecialuses_31.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposespublicutilities_32.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposesprison_33.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposeshospital_34.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposeshighschool_35.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Publicpurposesairport_36.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Privaterecreation_37.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Primaryregionalroads_38.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Portinstallations_39.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Otherregionalroads_40.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Industrialdeferred_41.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Regionalcentre_42.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Industrial_43.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Urban_44.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_Urbandeferred_45.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'label': 'hidden field', 'rs_class': 'hidden field', 'reg_scheme': 'hidden field', });
lyr_ClearingRegulationsScheduleOneAreas_46.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'schedule1_': 'hidden field', 'st_area(sh': 'hidden field', 'st_perimet': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_CoastalPlanExtents_47.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'planid': 'hidden field', 'plan_name': 'hidden field', 'plan_title': 'hidden field', 'plan_date': 'hidden field', 'plan_type': 'hidden field', 'author': 'hidden field', 'summary': 'hidden field', 'status': 'hidden field', 'study_area': 'hidden field', 'region': 'hidden field', 'comments': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_GovernmentSeweragePolicy_48.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'layer': 'hidden field', 'feature_ty': 'hidden field', 'feature_na': 'hidden field', 'label': 'hidden field', 'policy_num': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_LandsofInterest_49.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'loi_pin': 'hidden field', 'loi_poly_a': 'hidden field', 'loi_identi': 'hidden field', 'loi_regno': 'hidden field', 'loi_tenure': 'hidden field', 'loi_act': 'hidden field', 'loi_catego': 'hidden field', 'loi_notes': 'hidden field', 'loi_prprie': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_LegislatedLandsandWaters_50.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'leg_pin': 'hidden field', 'leg_poly_a': 'hidden field', 'leg_class': 'hidden field', 'leg_identi': 'hidden field', 'leg_purpos': 'hidden field', 'leg_vestin': 'hidden field', 'leg_name': 'hidden field', 'leg_name_s': 'hidden field', 'leg_iucn': 'hidden field', 'leg_tenure': 'hidden field', 'leg_act': 'hidden field', 'leg_catego': 'hidden field', 'leg_notes': 'hidden field', 'leg_agreem': 'hidden field', 'leg_classi': 'hidden field', 'leg_regno': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_NativeVegetationExtent_51.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'id': 'hidden field', 'poly_area': 'hidden field', 'capture_scale': 'hidden field', 'orthophoto': 'hidden field', 'comments': 'hidden field', });
lyr_BushFireProneAreas_52.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'lga': 'hidden field', 'designatio': 'hidden field', 'type': 'hidden field', 'designat_1': 'hidden field', 'st_area(sh': 'hidden field', 'st_perimet': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_StatePlanningPolicyTransportNoiseCorridor_53.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'layer': 'hidden field', 'feature_type': 'hidden field', 'feature_name': 'hidden field', 'label': 'hidden field', 'policy_number': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_AboriginalCulturalHeritageHistoric_54.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'ach_identi': 'hidden field', 'name': 'hidden field', 'place_stat': 'hidden field', 'place_type': 'hidden field', 'region': 'hidden field', 'culturally': 'hidden field', 'cultural_1': 'hidden field', 'restricted': 'hidden field', 'boundary_r': 'hidden field', 'knowledge_': 'hidden field', 'legacy_id': 'hidden field', 'boundary_l': 'hidden field', 'objectid': 'hidden field', 'st_area(sh': 'hidden field', 'st_perimet': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_AboriginalCulturalHeritageLodged_55.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'ach_identi': 'hidden field', 'name': 'hidden field', 'place_stat': 'hidden field', 'place_type': 'hidden field', 'region': 'hidden field', 'culturally': 'hidden field', 'cultural_1': 'hidden field', 'restricted': 'hidden field', 'boundary_r': 'hidden field', 'knowledge_': 'hidden field', 'legacy_id': 'hidden field', 'boundary_l': 'hidden field', 'objectid': 'hidden field', 'st_area(sh': 'hidden field', 'st_perimet': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_AboriginalCulturalHeritageRegister_56.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'ach_identi': 'hidden field', 'name': 'hidden field', 'place_stat': 'hidden field', 'place_type': 'hidden field', 'region': 'hidden field', 'culturally': 'hidden field', 'cultural_1': 'hidden field', 'restricted': 'hidden field', 'boundary_r': 'hidden field', 'knowledge_': 'hidden field', 'legacy_id': 'hidden field', 'boundary_l': 'hidden field', 'objectid': 'hidden field', 'st_area(sh': 'hidden field', 'st_perimet': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_AcidSulfateSoilRisk_57.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'createdate': 'hidden field', 'capture': 'hidden field', 'riskclass': 'hidden field', 'risk_categ': 'hidden field', 'natcode': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_Floodfringe_58.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'ext_type': 'hidden field', 'status': 'hidden field', 'start_date': 'hidden field', 'location': 'hidden field', 'vert_datum': 'hidden field', 'date_check': 'hidden field', 'source': 'hidden field', 'comments': 'hidden field', 'ufi': 'hidden field', 'crt_date': 'hidden field', 'src_date': 'hidden field', 'edit_by': 'hidden field', 'auth_by': 'hidden field', 'cap_meth': 'hidden field', 'cap_scale': 'hidden field', 'online': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_MiningTenements_59.set('fieldLabels', {'fid': 'hidden field', 'oid': 'hidden field', 'gid': 'hidden field', 'tenid': 'hidden field', 'type': 'hidden field', 'survstatus': 'hidden field', 'tenstatus': 'hidden field', 'holdercnt': 'hidden field', 'holder1': 'hidden field', 'addr1': 'hidden field', 'holder2': 'hidden field', 'addr2': 'hidden field', 'holder3': 'hidden field', 'addr3': 'hidden field', 'holder4': 'hidden field', 'addr4': 'hidden field', 'holder5': 'hidden field', 'addr5': 'hidden field', 'holder6': 'hidden field', 'addr6': 'hidden field', 'holder7': 'hidden field', 'addr7': 'hidden field', 'holder8': 'hidden field', 'addr8': 'hidden field', 'holder9': 'hidden field', 'addr9': 'hidden field', 'fmt_tenid': 'hidden field', 'legal_area': 'hidden field', 'unit_of_me': 'hidden field', 'special_in': 'hidden field', 'extract_da': 'hidden field', 'grantdate': 'hidden field', 'granttime': 'hidden field', 'startdate': 'hidden field', 'starttime': 'hidden field', 'enddate': 'hidden field', 'endtime': 'hidden field', 'st_area(the_geom)': 'hidden field', 'st_perimeter(the_geom)': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_10metrecontours_60.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'id': 'hidden field', 'elevation': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_2metrecontours_61.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'elevation_m': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_APAssessmentProgram_62.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'place_no': 'hidden field', 'place_name': 'hidden field', 'location': 'hidden field', 'lga': 'hidden field', 'her_record': 'hidden field', 'date_modif': 'hidden field', 'cluster': 'hidden field', 'more_info': 'hidden field', });
lyr_FWFloodway_63.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'ext_type': 'hidden field', 'status': 'hidden field', 'start_date': 'hidden field', 'location': 'hidden field', 'vert_datum': 'hidden field', 'date_check': 'hidden field', 'source': 'hidden field', 'comments': 'hidden field', 'ufi': 'hidden field', 'crt_date': 'hidden field', 'src_date': 'hidden field', 'edit_by': 'hidden field', 'auth_by': 'hidden field', 'cap_meth': 'hidden field', 'cap_scale': 'hidden field', 'online': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_HAHeritageAgreements_64.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'place_no': 'hidden field', 'place_name': 'hidden field', 'location': 'hidden field', 'lga': 'hidden field', 'her_record': 'hidden field', 'date_modif': 'hidden field', 'cluster': 'hidden field', 'more_info': 'hidden field', });
lyr_HAHeritageArea_65.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'place_no': 'hidden field', 'place_name': 'hidden field', 'location': 'hidden field', 'lga': 'hidden field', 'more_info': 'hidden field', 'shape_leng': 'hidden field', 'st_area(sh': 'hidden field', 'st_perimet': 'hidden field', });
lyr_HLHeritageList_66.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'place_no': 'hidden field', 'place_name': 'hidden field', 'location': 'hidden field', 'lga': 'hidden field', 'more_info': 'hidden field', 'shape_leng': 'hidden field', 'st_area(sh': 'hidden field', 'st_perimet': 'hidden field', });
lyr_LSLocalSurvey_67.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'place_no': 'hidden field', 'place_name': 'hidden field', 'location': 'hidden field', 'lga': 'hidden field', 'her_record': 'hidden field', 'date_modif': 'hidden field', 'cluster': 'hidden field', 'more_info': 'hidden field', });
lyr_POProtectionOrder_68.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'place_no': 'hidden field', 'place_name': 'hidden field', 'location': 'hidden field', 'lga': 'hidden field', 'her_record': 'hidden field', 'date_modif': 'hidden field', 'cluster': 'hidden field', 'more_info': 'hidden field', });
lyr_RSSARegionSchemeSpecialAreas_69.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'rs_code': 'hidden field', 'descriptio': 'hidden field', 'site_no': 'hidden field', 'label': 'hidden field', 'reg_scheme': 'hidden field', 'LGA_NAME': 'hidden field', });
lyr_SRStateRegister_70.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'place_no': 'hidden field', 'place_name': 'hidden field', 'location': 'hidden field', 'lga': 'hidden field', 'her_record': 'hidden field', 'date_modif': 'hidden field', 'cluster': 'hidden field', 'more_info': 'hidden field', });
lyr_WaterwaysBuffered_71.set('fieldLabels', {'fid': 'hidden field', 'DN': 'hidden field', });
lyr_GlenIrisDistrictStructurePlanEast_72.set('fieldLabels', {'id': 'hidden field', });
lyr_TuartBrookLocalStructurePlan_73.set('fieldLabels', {'id': 'hidden field', });
lyr_Unzoned_76.set('fieldLabels', {'fid': 'hidden field', 'Suburb': 'hidden field', 'Address': 'inline label - visible with data', 'Current Zone': 'inline label - visible with data', 'Gross HA': 'inline label - visible with data', 'NDH': 'hidden field', 'Zoned / Rezone': 'inline label - visible with data', });
lyr_Rezone_77.set('fieldLabels', {'fid': 'hidden field', 'Suburb': 'hidden field', 'Address': 'hidden field', 'Gross HA': 'hidden field', 'Current Zone': 'hidden field', });
lyr_Zoned_78.set('fieldLabels', {'fid': 'hidden field', 'PARCEL': 'header label - always visible', 'Address': 'inline label - visible with data', 'Zoned / Rezone': 'inline label - visible with data', 'Current Zone': 'inline label - visible with data', 'Strategy': 'inline label - visible with data', 'Strat Link': 'inline label - visible with data', 'Suburb': 'inline label - visible with data', 'Overlays': 'inline label - visible with data', 'Gross HA': 'inline label - visible with data', 'NDH': 'inline label - visible with data', 'Lot Yield @ 15Dw/Ha': 'inline label - visible with data', 'VALLUE @ 467m2': 'header label - always visible', 'Market Value (20%DM)': 'inline label - visible with data', 'Current RLP': 'inline label - visible with data', 'Current OPC': 'inline label - visible with data', 'Market Value (30%DM)': 'inline label - visible with data', 'Market Value (25%DM)': 'inline label - visible with data', 'Market Value (15%DM)': 'inline label - visible with data', 'Market Value (12%DM)': 'inline label - visible with data', 'Market Value (10%DM)': 'inline label - visible with data', 'Last Sold Price': 'inline label - visible with data', 'Last Sold Date': 'inline label - visible with data', 'OWNERSHIP': 'header label - always visible', 'Estate Status': 'inline label - visible with data', 'Developer': 'inline label - visible with data', 'Vendor Company': 'inline label - visible with data', 'Vendor Names': 'inline label - visible with data', 'Vendor Mobiles': 'inline label - visible with data', 'Vendor Emails': 'inline label - visible with data', 'Vendor Addresses': 'inline label - visible with data', 'Major Landowner': 'inline label - visible with data', 'Lead Link': 'inline label - visible with data', });
lyr_Suburb_79.set('fieldLabels', {'fid': 'hidden field', 'SAL_CODE21': 'hidden field', 'Suburb': 'hidden field', 'STE_CODE21': 'hidden field', 'STE_NAME21': 'hidden field', 'AUS_CODE21': 'hidden field', 'AUS_NAME21': 'hidden field', 'AREASQKM21': 'hidden field', 'LOCI_URI21': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SHAPE_Area': 'hidden field', });
lyr_LGA_80.set('fieldLabels', {'fid': 'hidden field', 'LGA_CODE24': 'hidden field', 'LGA_NAME24': 'hidden field', 'STE_CODE21': 'hidden field', 'STE_NAME21': 'hidden field', 'AUS_CODE21': 'hidden field', 'AUS_NAME21': 'hidden field', 'AREASQKM': 'hidden field', 'LOCI_URI21': 'hidden field', });
lyr_Estate_81.set('fieldLabels', {'fid': 'hidden field', 'Estate Name': 'inline label - visible with data', 'Estate Status': 'inline label - visible with data', 'No of Lots': 'inline label - visible with data', 'Developer': 'inline label - visible with data', 'LGA': 'hidden field', });
lyr_MajorLandowner_82.set('fieldLabels', {'fid': 'hidden field', 'PARCEL': 'hidden field', 'Address': 'hidden field', 'Strategy': 'hidden field', 'Strat Link': 'hidden field', 'Zoned / Rezone': 'hidden field', 'Suburb': 'hidden field', 'Gross HA': 'hidden field', 'NDH': 'hidden field', 'Last Sold Price': 'hidden field', 'Last Sold Date': 'hidden field', 'Current Zone': 'hidden field', 'Overlays': 'hidden field', 'Value @ 467m2': 'hidden field', 'Current RLP': 'hidden field', 'Current OPC': 'hidden field', 'Market Value (30%DM)': 'hidden field', 'Market Value (25%DM)': 'hidden field', 'Market Value (20%DM)': 'hidden field', 'Market Value (15%DM)': 'hidden field', 'Market Value (12%DM)': 'hidden field', 'Market Value (10%DM)': 'hidden field', 'Lot Yield @ 15Dw/Ha': 'hidden field', 'OWNERSHIP': 'hidden field', 'Vendor Company': 'hidden field', 'Vendor Names': 'hidden field', 'Vendor Mobiles': 'hidden field', 'Vendor Emails': 'hidden field', 'Vendor Addresses': 'hidden field', 'Major Landowner': 'hidden field', 'Estate Status': 'hidden field', 'Developer': 'hidden field', 'Lead Link': 'hidden field', });
lyr_EstateLabel_83.set('fieldLabels', {'fid': 'hidden field', 'Estate Name': 'no label', 'Estate Status': 'no label', 'No of Lots': 'no label', 'Developer': 'hidden field', 'LGA': 'hidden field', });
lyr_ParcelAttributesLabel_84.set('fieldLabels', {'fid': 'hidden field', 'PARCEL': 'hidden field', 'Address': 'hidden field', 'Strategy': 'hidden field', 'Strat Link': 'hidden field', 'Zoned / Rezone': 'hidden field', 'Suburb': 'hidden field', 'Gross HA': 'hidden field', 'NDH': 'hidden field', 'Last Sold Price': 'hidden field', 'Last Sold Date': 'hidden field', 'Current Zone': 'hidden field', 'Overlays': 'hidden field', 'Value @ 467m2': 'hidden field', 'Current RLP': 'hidden field', 'Current OPC': 'hidden field', 'Market Value (30%DM)': 'hidden field', 'Market Value (25%DM)': 'hidden field', 'Market Value (20%DM)': 'hidden field', 'Market Value (15%DM)': 'hidden field', 'Market Value (12%DM)': 'hidden field', 'Market Value (10%DM)': 'hidden field', 'Lot Yield @ 15Dw/Ha': 'hidden field', 'OWNERSHIP': 'hidden field', 'Vendor Company': 'hidden field', 'Vendor Names': 'hidden field', 'Vendor Mobiles': 'hidden field', 'Vendor Emails': 'hidden field', 'Vendor Addresses': 'hidden field', 'Major Landowner': 'hidden field', 'Estate Status': 'hidden field', 'Developer': 'hidden field', 'Lead Link': 'hidden field', 'Unique ID': 'hidden field', });
lyr_ParcelAttributesLabel_84.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});