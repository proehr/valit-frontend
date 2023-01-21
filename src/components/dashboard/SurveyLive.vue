<template>
  <q-card class="q-pa-sm"  id="capture2">
    <q-card-section class="row justify-between items-center">
      <div class="text-subtitle1">Survey</div>
      <q-btn icon="open_in_new" flat dense @click="handlePiPRequest" />
    </q-card-section>
    <q-card-section class="q-pl-xs q-pr-md q-py-none">
      <apexchart
        type="bar"
        height="270"
        :options="chartOptions"
        :series="series"
      ></apexchart>
    </q-card-section>
  </q-card>
</template>

<script lang="ts">
import html2canvas from "html2canvas";
export default {
  data() {
    return {
      series: [
        {
          name: "Votes",
          data: [6, 3, 1, 5],
        },
      ],
      chartOptions: {
        chart: {
          type: "bar",
          stacked: true,
          toolbar: {
            show: false,
          },
        },
        colors: [
          "rgba(13, 193, 139, 1)",
          "rgba(239, 70, 70, 1)",
          "rgba(239, 70, 70, 1)",
          "rgba(239, 70, 70, 1)",
        ],
        plotOptions: {
          bar: {
            columnWidth: "20px",
            borderRadius: 6,
            distributed: true,
            borderRadiusOnAllStackedSeries: true,
            dataLabels: {
              total: {
                enabled: true,
                style: {
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#374151",
                },
                offsetY: -4,
              },
            },
          },
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              legend: {
                position: "bottom",
                offsetX: -10,
                offsetY: 0,
              },
            },
          },
        ],
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        xaxis: {
          categories: ["A", "B", "C", "D"],
          labels: {
            style: {
              fontSize: "22px",
              fontWeight: 600,
              fontFamily: "Rubik",
              color: "#1E2A3D",
            },
            offsetY: 6,
            maxHeight: 50,
          },
        },
        yaxis: {
          // min: 0,
          // max: 100,
          // tickAmount: 2,
          labels: {
            style: {
              fontSize: "14px",
            },
          },
        },
      },
    };
  },
  methods: {
    handlePiPRequest() {
      html2canvas(document.querySelector("#capture2")!).then((canvas) => {
        const video = document.querySelector("#pip-target") as HTMLVideoElement;
        if (video === null) {
          return;
        }

        const stream = canvas.captureStream();
        video.srcObject = stream;
        video.addEventListener("loadedmetadata", () => {
          // if (!document.pictureInPictureElement) {
          //   video.requestPictureInPicture().catch((error) => {
          //     // Video failed to enter Picture-in-Picture mode.
          //   });
          // } else {
          //   this.isActivePiP = false;
          //   document.exitPictureInPicture().catch((error) => {
          //     // Video failed to leave Picture-in-Picture mode.
          //   });
          // }

          this.enterPictureInPicture(video);
        });
      });
    },

    enterPictureInPicture(videoElement: HTMLVideoElement) {
      if (
        document.pictureInPictureEnabled &&
        !videoElement.disablePictureInPicture
      ) {
        try {
          if (document.pictureInPictureElement) {
            document.exitPictureInPicture();
          }
          videoElement.requestPictureInPicture();
        } catch (err) {
          console.error(err);
        }
      }
    },
  },
};
</script>

<style scoped lang="scss"></style>
