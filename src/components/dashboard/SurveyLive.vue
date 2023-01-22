<template>
  <q-card class="q-pa-sm" id="capture-survey">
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
    const data: number[] = [6, 3, 1, 5];
    const highestVoteAmount: number = Math.max(...data);

    return {
      series: [
        {
          name: "Votes",
          data: data,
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
        colors: data.map((voteAmount) => {
          if (voteAmount === highestVoteAmount) return "rgba(13, 193, 139, 1)";
          else return "rgba(55, 65, 81, 0.85)";
        }),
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
    async handlePiPRequest() {
      const video = document.querySelector("#pip-target") as HTMLVideoElement;
      if (!video || !document.pictureInPictureEnabled) return;
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture().then(() => {
          video.pause();
          video.srcObject = null;
        });
        return;
      }

      const captureSurvey = document.querySelector("#capture-survey");
      if (!captureSurvey) return;
      html2canvas(captureSurvey as HTMLElement, { allowTaint: true }).then(
        (canvas) => {
          const stream = canvas.captureStream();
          video.srcObject = stream;
          video.addEventListener("loadedmetadata", () => {
            try {
              this.enterPictureInPicture(video);
            } catch (error) {
              console.error(error);
            }
          });

          video.addEventListener("leavepictureinpicture", () => {
            console.log("leavepictureinpicture");
            video.pause();
            video.srcObject = null;
            video.removeEventListener("loadedmetadata", () => {}, true);
            video.removeEventListener("leavepictureinpicture", () => {}, true);
          });
        }
      );
    },

    async enterPictureInPicture(videoElement: HTMLVideoElement) {
      try {
        await videoElement
          .requestPictureInPicture()
          .then((pictureInPictureWindow) => {
            console.log("Entered Picture-in-Picture mode");
            pictureInPictureWindow.addEventListener(
              "resize",
              () => console.log("resized PiP"),
              false
            );
          })
          .catch((error) => {
            console.error(error);
          });
      } catch (err) {
        console.error(err);
      }
    },
  },
};
</script>

<style scoped lang="scss"></style>
