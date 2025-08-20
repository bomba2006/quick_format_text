document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('run-form');
    const inputs = form.querySelectorAll('input.auto-advance, input[type="number"], input[type="text"]');

    inputs.forEach((input, index) => {
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault(); 
                const nextInput = inputs[index + 1];
                if (nextInput) {
                    nextInput.focus();
                } else {
                    // Optionally, you can trigger the generate button if it's the last input
                    document.querySelector('button').click();
                }
            }
        });
    });
});


function generateText() {
    // Weather
    const dry = document.getElementById('dry').value;
    const humidity = document.getElementById('humidity').value;
    const startTime = document.getElementById('start-time').value;

    // Run Stats
    const distance = document.getElementById('distance').value;
    const duration = document.getElementById('duration').value;
    const pace = document.getElementById('pace').value;
    const firstKilo = document.getElementById('first-kilo').value;
    const secondKilo = document.getElementById('second-kilo').value;
    const thirdKilo = document.getElementById('third-kilo').value;
    const kcal = document.getElementById('kcal').value;
    const avgHr = document.getElementById('avg-hr').value;
    const steps = document.getElementById('steps').value;
    const avgCadence = document.getElementById('avg-cadence').value;
    const verticalRatio = document.getElementById('vertical-ratio').value;
    const verticalAmplitude = document.getElementById('vertical-amplitude').value;
    const gct = document.getElementById('gct').value;
    const peakHr = document.getElementById('peak-hr').value;
    const startingHr = document.getElementById('starting-hr').value;
    const lightZoneHr = document.getElementById('light-zone-hr').value;
    const intensiveHr = document.getElementById('intensive-hr').value;
    const aerobicHr = document.getElementById('aerobic-hr').value;
    const anaerobicHr = document.getElementById('anaerobic-hr').value;
    const vo2MaxHr = document.getElementById('vo2-max-hr').value;
    const recoveryRate = document.getElementById('recovery-rate').value;
    const maxPace = document.getElementById('max-pace').value;
    const vo2MaxValue = document.getElementById('vo2-max-value').value;

    const generatedText = `
Weather:
Dry  ${dry}°c with ${humidity}% humidity with the sun high and in ${startTime} started run

Run stats:
${distance}km
${duration}
${pace}(first kilo:${firstKilo}, second ${secondKilo},third kilo: ${thirdKilo})
Kcal ${kcal}
Avg hr ${avgHr}
${steps} steps
${avgCadence} avg cadence
${verticalRatio} vertical ratio
${verticalAmplitude} vertical amplitude
Gct ${gct}
Peak hr ${peakHr}
Starting hr ${startingHr}
Light zone hr ${lightZoneHr}
Intensive ${intensiveHr}
Aerobic ${aerobicHr}
Anaerobic ${anaerobicHr}
Vo2 max ${vo2MaxHr}
Recovery rate ${recoveryRate}
Max pace ${maxPace}
${vo2MaxValue} vo2 max
`;

    document.getElementById('generated-text').textContent = generatedText;
}