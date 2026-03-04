import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";
import "@webcomponents/custom-elements/custom-elements.min";
import "@webcomponents/custom-elements/src/native-shim.js";
import { ModuleManager, Visibility } from "@infragistics/igniteui-webcomponents-core";
import {
  IgcDataChartCoreModule,
  IgcDataChartCategoryCoreModule,
  IgcDataChartCategoryModule,
  IgcDataChartInteractivityModule,
  IgcColumnSeriesModule,
  IgcLegendModule,
  IgcDataLegendModule,
  IgcDataChartComponent,
  IgcLegendBaseComponent,
  IgcLegendComponent,
  IgcLegendMouseButtonEventArgs,
  LegendOrientation,
  IgcColumnSeriesComponent,
} from "@infragistics/igniteui-webcomponents-charts";

ModuleManager.register(
  IgcDataChartCoreModule,
  IgcDataChartCategoryCoreModule,
  IgcDataChartCategoryModule,
  IgcDataChartInteractivityModule,
  IgcColumnSeriesModule,
  IgcLegendModule,
  IgcDataLegendModule,
);

const data = [
  { Label: "A", Value1: 1.0, Value2: 3.0, Value3: 7.0 },
  { Label: "B", Value1: 2.0, Value2: 5.0, Value3: 4.0 },
  { Label: "C", Value1: 6.0, Value2: 2.0, Value3: 8.0 },
  { Label: "D", Value1: 8.0, Value2: 4.0, Value3: 3.0 },
  { Label: "E", Value1: 2.0, Value2: 7.0, Value3: 6.0 },
];

const chart = document.getElementById("chart") as IgcDataChartComponent;
const legend = document.getElementById("legend") as IgcLegendComponent;
chart.legend = legend;
chart.dataSource = data;
legend.orientation = LegendOrientation.Horizontal;

// 凡例アイテムがマウス左ボタンでクリックされたときのイベントハンドラを設定
legend.legendItemMouseLeftButtonDown = (s: IgcLegendBaseComponent, e: IgcLegendMouseButtonEventArgs) => {
  // e.series.name でクリックされたシリーズの name 属性を取得
  const name = e.series.name; // "series1" / "series2" / "series3"

  // name 属性を使って HTML 上の igc-column-series 要素を取得
  const seriesElement = document.querySelector(`igc-column-series[name="${name}"]`) as IgcColumnSeriesComponent;

  if (!seriesElement) return;

  // 現在の表示状態を確認して、表示/非表示をトグル
  seriesElement.visibility =
    seriesElement.visibility === Visibility.Visible
      ? Visibility.Collapsed // 表示中 → 非表示
      : Visibility.Visible; // 非表示 → 表示
};
